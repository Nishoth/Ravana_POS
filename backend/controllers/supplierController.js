const Supplier = require('../models/Supplier');

const addSupplier = async (req, res) => {
  const { name, contact, address, products } = req.body;
  try {
    const supplier = await Supplier.create({ name, contact, address, products });
    res.status(201).json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find().populate('products');
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addSupplier, getSuppliers };