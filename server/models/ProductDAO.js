require('../utils/MongooseUtil');
const Models = require('./Models');

const ProductDAO = {
  // 1. Lấy tất cả sản phẩm
  async selectAll() {
    const query = {};
    const products = await Models.Product.find(query).exec();
    return products;
  },
  // 2. Thêm mới sản phẩm
  async insert(product) {
    const mongoose = require('mongoose');
    product._id = new mongoose.Types.ObjectId();
    const result = await Models.Product.create(product);
    return result;
  },
  // 3. Lấy chi tiết 1 sản phẩm theo ID
  async selectByID(_id) {
    const product = await Models.Product.findById(_id).exec();
    return product;
  },// Lấy các sản phẩm mới nhất (Sắp xếp theo ngày tạo giảm dần)
  async selectTopNew(top) {
    const query = {};
    const mysort = { cdate: -1 }; // descending
    const products = await Models.Product.find(query).sort(mysort).limit(top).exec();
    return products;
  },
  // Lấy các sản phẩm bán chạy nhất (Dựa trên số lượng trong Order)
  async selectTopHot(top) {
    const items = await Models.Order.aggregate([
      { $match: { status: 'APPROVED' } },
      { $unwind: '$items' },
      { $group: { _id: '$items.product._id', sum: { $sum: '$items.quantity' } } },
      { $sort: { sum: -1 } }, // descending
      { $limit: top }
    ]).exec();
    var products = [];
    for (const item of items) {
      const product = await ProductDAO.selectByID(item._id);
      products.push(product);
    }
    return products;
  },
  // 4. Cập nhật sản phẩm
  async update(product) {
    const newvalues = { name: product.name, price: product.price, image: product.image, category: product.category };
    const result = await Models.Product.findByIdAndUpdate(product._id, newvalues, { new: true });
    return result;
  },
  // 5. Xóa sản phẩm
  async delete(_id) {
    const result = await Models.Product.findByIdAndDelete(_id);
    return result;
  },
  // Lấy sản phẩm theo ID của danh mục
  async selectByCatID(_cid) {
    const query = { 'category._id': _cid };
    const products = await Models.Product.find(query).exec();
    return products;
  },
  // Tìm kiếm sản phẩm theo từ khóa (có dùng Regex để tìm gần đúng và không phân biệt hoa thường)
  async selectByKeyword(keyword) {
    const query = { name: { $regex: new RegExp(keyword, "i") } };
    const products = await Models.Product.find(query).exec();
    return products;
  }
};
module.exports = ProductDAO;