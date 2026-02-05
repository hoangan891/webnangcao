// BƯỚC 1: KHAI BÁO VÀ CẤU HÌNH
const mongoose = require('mongoose');
const MyConstants = require('./utils/MyConstants'); 
const dbURI = 'mongodb+srv://' + MyConstants.DB_USER + ':' + MyConstants.DB_PASS + '@' + MyConstants.DB_SERVER + '/HomeworkDB';

mongoose.connect(dbURI)
  .then(() => {
    console.log('✅ Đã kết nối MongoDB Cloud (Database: HomeworkDB)');
    runBaiTap(); 
  })
  .catch(err => console.error(' Lỗi kết nối:', err));

// BƯỚC 2: TẠO SCHEMA VÀ MODEL 
// 1. Schema Category 
const categorySchema = new mongoose.Schema({
  _id: String, 
  name: String,
  parent_category_id: { type: String, default: null } 
}, { _id: false, versionKey: false });

// 2. Schema Product
const productSchema = new mongoose.Schema({
  _id: String,
  name: String,
  description: String,
  price: Number,
  categories_id: [String], 
  images: [String],
  show: Boolean
}, { _id: false, versionKey: false });

// Tạo Model
const Category = mongoose.model('CategoryHomework', categorySchema);
const Product = mongoose.model('ProductHomework', productSchema);

// BƯỚC 3: CÁC HÀM XỬ LÝ 

// 1. Thêm 1 category mới
async function addCategory(id, name, parentId = null) {
  try {
    await Category.create({ _id: id, name: name, parent_category_id: parentId });
    console.log(`[Thêm Category OK]: ${name} (${id})`);
  } catch (e) { console.log(`[Lỗi thêm Cat]: ${e.message}`); }
}

// 2. Thêm 1 product mới
async function addProduct(data) {
  try {
    await Product.create(data);
    console.log(`[Thêm Product OK]: ${data.name}`);
  } catch (e) { console.log(`[Lỗi thêm Prod]: ${e.message}`); }
}

// 3. Sửa 1 category theo id
async function updateCategory(id, newName) {
  const res = await Category.findByIdAndUpdate(id, { name: newName }, { new: true });
  console.log(`[Sửa Category]: ID ${id} -> Tên mới: ${res ? res.name : 'Không tìm thấy'}`);
}

// 4. Sửa 1 product theo id
async function updateProduct(id, newData) {
  const res = await Product.findByIdAndUpdate(id, newData, { new: true });
  console.log(`[Sửa Product]: ID ${id} -> Giá mới: ${res ? res.price : 'Không tìm thấy'}`);
}

// 5. Xóa 1 product theo id
async function deleteProduct(id) {
  await Product.findByIdAndDelete(id);
  console.log(`[Xóa Product]: Đã xóa ID ${id}`);
}

// 6. Xóa 1 category theo id (Ràng buộc: Không con, không sản phẩm)
async function deleteCategoryStrict(cateId) {
  const hasChild = await Category.findOne({ parent_category_id: cateId });
  const hasProduct = await Product.findOne({ categories_id: cateId });

  if (hasChild || hasProduct) {
    console.log(`[Xóa Category Fail]: Không thể xóa ${cateId} (Vì đang chứa Category con hoặc Sản phẩm)`);
  } else {
    await Category.findByIdAndDelete(cateId);
    console.log(`[Xóa Category OK]: Đã xóa ${cateId}`);
  }
}

// 7. Lấy danh sách category (Kèm thông tin con)
async function getCategoriesWithChildren() {
  const list = await Category.aggregate([
    {
      $lookup: {
        from: 'categoryhomeworks',
        localField: '_id',
        foreignField: 'parent_category_id',
        as: 'children_categories'
      }
    }
  ]);
  console.log('\n--- DANH SÁCH CATEGORY VÀ CON ---');
  console.log(JSON.stringify(list, null, 2));
}

// 8. Lấy danh sách các product
async function getAllProducts() {
  const list = await Product.find({});
  console.log('\n--- TẤT CẢ SẢN PHẨM ---');
  list.forEach(p => console.log(`- ${p.name} (Giá: ${p.price})`));
}

// 9. Tìm kiếm product theo tên 
async function searchProduct(keyword) {
  const list = await Product.find({ name: { $regex: keyword, $options: 'i' } });
  console.log(`\n--- TÌM KIẾM TỪ KHÓA "${keyword}" ---`);
  console.log(list);
}

// 10. Tìm danh sách product theo category
async function getProductsByCate(cateId) {
  const list = await Product.find({ categories_id: cateId });
  console.log(`\n--- SẢN PHẨM THUỘC LOẠI ${cateId} ---`);
  list.forEach(p => console.log(`- ${p.name}`));
}

// BƯỚC 4: CHẠY THỬ NGHIỆM (MAIN)
async function runBaiTap() {
  console.log('\n=== BẮT ĐẦU CHẠY BÀI TẬP ===\n');

  // Xóa sạch dữ liệu cũ để test cho chuẩn
  await Category.deleteMany({});
  await Product.deleteMany({});

  // --- A. THÊM DỮ LIỆU ---
  await addCategory('CAT_LAPTOP', 'Laptop (Cha)');
  await addCategory('CAT_DELL', 'Dell (Con)', 'CAT_LAPTOP'); 
  await addCategory('CAT_MAC', 'Macbook (Con)', 'CAT_LAPTOP');
  
  await addProduct({
    _id: 'P01', name: 'Dell XPS 13', description: 'Mỏng nhẹ', price: 2000,
    categories_id: ['CAT_DELL', 'CAT_LAPTOP'], images: [], show: true
  });
  await addProduct({
    _id: 'P02', name: 'Macbook Air M2', description: 'Apple', price: 2500,
    categories_id: ['CAT_MAC', 'CAT_LAPTOP'], images: [], show: true
  });

  // --- B. TEST CHỨC NĂNG ---
  await updateCategory('CAT_MAC', 'Apple Macbook Air'); 
  await updateProduct('P01', { price: 1800 });          
  
  await getCategoriesWithChildren(); 
  await getAllProducts();           
  await searchProduct('XPS');       
  await getProductsByCate('CAT_LAPTOP');

  // --- C. TEST XÓA RÀNG BUỘC ---
  console.log('\n--- TEST XÓA ---');
  await deleteCategoryStrict('CAT_LAPTOP'); 
  await deleteProduct('P01');               
  await deleteCategoryStrict('CAT_DELL');  
  console.log('\n=== KẾT THÚC BÀI TẬP ===');
  process.exit();
}