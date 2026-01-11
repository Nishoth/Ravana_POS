const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  supplier_id: {
    type: DataTypes.INTEGER
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  cost_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  barcode: {
    type: DataTypes.STRING(255),
    unique: true
  },
  image: {
    type: DataTypes.STRING(500)
  }
}, {
  tableName: 'products',
  timestamps: true, // This will automatically manage createdAt and updatedAt
  underscored: true // Use snake_case for field names
});

// Define associations
Product.associate = (models) => {
  Product.belongsTo(models.Category, { foreignKey: 'category_id', as: 'category' });
  Product.belongsTo(models.Supplier, { foreignKey: 'supplier_id', as: 'supplier' });
  Product.hasMany(models.BillItem, { foreignKey: 'product_id', as: 'bill_items' });
};

module.exports = Product;