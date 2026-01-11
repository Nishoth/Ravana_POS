const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const BillItem = sequelize.define('BillItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  bill_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  discount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  }
}, {
  tableName: 'bill_items',
  timestamps: false // We don't need timestamps for this junction table
});

// Define associations
BillItem.associate = (models) => {
  BillItem.belongsTo(models.Bill, { foreignKey: 'bill_id', as: 'bill' });
  BillItem.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
};

module.exports = BillItem;