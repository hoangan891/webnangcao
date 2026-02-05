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
  }
};
module.exports = ProductDAO;