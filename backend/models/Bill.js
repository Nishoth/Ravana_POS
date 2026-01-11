const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

// Bill model
const Bill = sequelize.define('Bill', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  total_amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  tax: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  cashier_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  customer_id: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'bills',
  timestamps: true, // This will automatically manage createdAt and updatedAt
  underscored: true // Use snake_case for field names
});

// Define associations
Bill.associate = (models) => {
  Bill.belongsTo(models.User, { foreignKey: 'cashier_id', as: 'cashier' });
  Bill.belongsTo(models.Customer, { foreignKey: 'customer_id', as: 'customer' });
  Bill.hasMany(models.BillItem, { foreignKey: 'bill_id', as: 'items' });
};

module.exports = Bill;