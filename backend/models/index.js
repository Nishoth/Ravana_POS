const { sequelize } = require('../config/db');

// Import all models
const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');
const Customer = require('./Customer');
const Supplier = require('./Supplier');
const Promotion = require('./Promotion');
const Bill = require('./Bill');
const BillItem = require('./BillItem');

// Define all associations
const models = {
  User,
  Category,
  Product,
  Customer,
  Supplier,
  Promotion,
  Bill,
  BillItem
};

// Set up associations
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

// Export models with associations
module.exports = models;