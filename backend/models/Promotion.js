const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Promotion = sequelize.define('Promotion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  discount_percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  category_id: {
    type: DataTypes.INTEGER
  },
  start_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'promotions',
  timestamps: true, // This will automatically manage createdAt and updatedAt
  underscored: true // Use snake_case for field names
});

// Define associations
Promotion.associate = (models) => {
  Promotion.belongsTo(models.Category, { foreignKey: 'category_id', as: 'category' });
};

module.exports = Promotion;