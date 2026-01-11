const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Customer = sequelize.define('Customer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    unique: true
  },
  phone: {
    type: DataTypes.STRING(50)
  },
  address: {
    type: DataTypes.TEXT
  },
  loyalty_points: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'customers',
  timestamps: true, // This will automatically manage createdAt and updatedAt
  underscored: true // Use snake_case for field names
});

// Define associations
Customer.associate = (models) => {
  Customer.hasMany(models.Bill, { foreignKey: 'customer_id', as: 'bills' });
};

module.exports = Customer;