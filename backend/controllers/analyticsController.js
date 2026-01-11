// //09
// const Product = require('../models/Product');
// const Bill = require('../models/Bill');

// const getAnalytics = async (req, res) => {
//   try {
//     // Total products
//     const totalProducts = await Product.countDocuments();

//     // Low stock products (stock <= 5)
//     const lowStock = await Product.find({ stock: { $lte: 5 } }).select('name stock');

//     // Total sales (sum of totalAmount from bills)
//     const totalSales = await Bill.aggregate([
//       { $group: { _id: null, total: { $sum: '$totalAmount' } } }
//     ]);

//     // Top 5 selling products
//     const topProducts = await Bill.aggregate([
//       { $unwind: '$items' },
//       {
//         $group: {
//           _id: '$items.product',
//           totalSold: { $sum: '$items.quantity' },
//           totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
//         }
//       },
//       { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
//       { $unwind: '$product' },
//       { $sort: { totalSold: -1 } },
//       { $limit: 5 },
//       {
//         $project: {
//           name: '$product.name',
//           totalSold: 1,
//           totalRevenue: 1
//         }
//       }
//     ]);

//     res.json({
//       totalProducts,
//       lowStock,
//       totalSales: totalSales[0]?.total || 0,
//       topProducts
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = { getAnalytics };

//new 
const Bill = require('../models/Bill');
const Product = require('../models/Product');

const getAnalytics = async (req, res) => {
  try {
    // Total Sales
    const totalSales = await Bill.aggregate([
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    // Low Stock Alerts (products with stock < 10)
    const lowStock = await Product.find({ stock: { $lt: 10 } }).populate('category');

    // Top-Selling Products
    const topProducts = await Bill.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          totalQuantity: { $sum: '$items.quantity' },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product',
        },
      },
      { $unwind: '$product' },
      { $project: { name: '$product.name', totalQuantity: 1 } },
    ]);

    // Profit Margins
    const profit = await Bill.aggregate([
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'products',
          localField: 'items.product',
          foreignField: '_id',
          as: 'product',
        },
      },
      { $unwind: '$product' },
      {
        $group: {
          _id: null,
          totalProfit: {
            $sum: {
              $multiply: [
                '$items.quantity',
                {
                  $subtract: [
                    '$items.price',
                    '$product.costPrice',
                  ],
                },
              ],
            },
          },
        },
      },
    ]);

    res.json({
      totalSales: totalSales[0]?.total || 0,
      lowStock,
      topProducts,
      totalProfit: profit[0]?.totalProfit || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAnalytics }; 