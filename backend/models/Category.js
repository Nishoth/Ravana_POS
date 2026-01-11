const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'categories',
  timestamps: true, // This will automatically manage createdAt and updatedAt
  underscored: true // Use snake_case for field names
});

// Define associations
Category.associate = (models) => {
  Category.hasMany(models.Product, { foreignKey: 'category_id', as: 'products' });
  Category.hasOne(models.Promotion, { foreignKey: 'category_id', as: 'promotion' });
};

module.exports = Category;