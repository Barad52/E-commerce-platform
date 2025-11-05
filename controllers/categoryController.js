const Category = require('../models/Category');
const Product = require('../models/Product');

exports.list = async (req, res) => {
  const categories = await Category.find();
  res.render('categoryList', { categories, user: req.user });
};

exports.create = async (req, res) => {
  const { name } = req.body;
  await Category.create({ name });
  res.redirect('/categories');
};

exports.delete = async (req, res) => {
  const id = req.params.id;
  await Product.updateMany({ category: id }, { $unset: { category: 1 }});
  await Category.findByIdAndDelete(id);
  res.redirect('/categories');
};

exports.update = async (req, res) => {
  const id = req.params.id;
  await Category.findByIdAndUpdate(id, { name: req.body.name });
  res.redirect('/categories');
};