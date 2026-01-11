

const models = require('../models');
const Product = models.Product;
const Category = models.Category;
const JsBarcode = require('jsbarcode');
const { createCanvas } = require('canvas');

const addProduct = async (req, res) => {
  const { name, category, supplier, price, stock, barcode, image } = req.body;
  try {
    // Generate barcode if not provided
    let finalBarcode = barcode;
    if (!finalBarcode) {
      finalBarcode = Math.floor(1000000000 + Math.random() * 9000000000).toString(); // Random 10-digit barcode
      const canvas = createCanvas();
      JsBarcode(canvas, finalBarcode, { format: 'CODE128' });
      finalBarcode = canvas.toDataURL('image/png'); // Store as base64 string
    }
    const product = await Product.create({ name, category_id: category, supplier_id: supplier, price, cost_price: price, stock, barcode: finalBarcode, image });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        {
          model: Category,
          as: 'category'
        },
        {
          model: models.Supplier,
          as: 'supplier'
        }
      ]
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.update(req.body, {
      where: { id },
      returning: true
    });
    
    if (product[0] === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    const updatedProduct = await Product.findByPk(id);
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    await Product.destroy({
      where: { id }
    });
    
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



module.exports = { addProduct, getProducts, updateProduct, deleteProduct };