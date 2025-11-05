const Product = require('../models/Product');
const User = require('../models/User');
const Category = require('../models/Category');

exports.listAll = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};
    if (category) filter.category = category;

    const products = await Product.find(filter)
      .populate('category')
      .populate('owner', 'username');

    const categories = await Category.find();

    res.render('productList', { products, categories, user: req.user });
  } catch (err) {
    console.error('❌ Error in listAll:', err);
    res.status(500).send('Server Error');
  }
};

exports.myProducts = async (req, res) => {
  try {
    const userId = req.user.id;
    const products = await Product.find({ owner: userId }).populate('category');
    res.render('myProducts', { products, user: req.user });
  } catch (err) {
    console.error('❌ Error in myProducts:', err);
    res.status(500).send('Server Error');
  }
};

exports.showCreateForm = async (req, res) => {
  try {
    const categories = await Category.find();
    res.render('productForm', { product: null, categories, user: req.user });
  } catch (err) {
    console.error('❌ Error in showCreateForm:', err);
    res.status(500).send('Server Error');
  }
};

exports.create = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;
    const product = new Product({
      title,
      description,
      price,
      category,
      owner: req.user.id,
    });

    await product.save();
    await User.findByIdAndUpdate(req.user.id, { $push: { products: product._id } });

    res.redirect('/products/my');
  } catch (err) {
    console.error('❌ Error in create:', err);
    res.status(500).send('Server Error');
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const categories = await Category.find();

    if (!product) return res.status(404).send('Product not found');

    res.render('productForm', { product, categories, user: req.user });
  } catch (err) {
    console.error('❌ Error in showEditForm:', err);
    res.status(500).send('Server Error');
  }
};

exports.update = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;
    const prod = await Product.findById(req.params.id);

    if (!prod) return res.status(404).send('Product not found');

    prod.title = title;
    prod.description = description;
    prod.price = price;
    prod.category = category;
    await prod.save();

    res.redirect('/products/my');
  } catch (err) {
    console.error('❌ Error in update:', err);
    res.status(500).send('Server Error');
  }
};

exports.delete = async (req, res) => {
  try {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).send('Product not found');

    await Product.findByIdAndDelete(req.params.id);
    await User.findByIdAndUpdate(prod.owner, { $pull: { products: prod._id } });

    res.redirect('/products/my');
  } catch (err) {
    console.error('❌ Error in delete:', err);
    res.status(500).send('Server Error');
  }
};

exports.viewItem = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category')
      .populate('owner', 'username');

    if (!product) return res.status(404).send('Product not found');

    res.render('productItem', { product, user: req.user });
  } catch (err) {
    console.error('❌ Error in viewItem:', err);
    res.status(500).send('Server Error');
  }
};