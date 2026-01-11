const Bill = require('../models/Bill');
const Product = require('../models/Product');
const Customer = require('../models/Customer');

// const createBill = async (req, res) => {
//   const { items, tax } = req.body;
//   try {
//     let totalAmount = 0;
//     for (let item of items) {
//       const product = await Product.findById(item.product);
//       if (!product || product.stock < item.quantity) {
//         return res.status(400).json({ message: `Invalid product or insufficient stock for ${product?.name}` });
//       }
//       totalAmount += item.quantity * item.price * (1 - (item.discount || 0) / 100);
//       product.stock -= item.quantity;
//       await product.save();
//     }
//     totalAmount += tax || 0;
//     const bill = await Bill.create({ items, totalAmount, tax, cashier: req.user._id });
//     res.status(201).json(bill);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const createBill = async (req, res) => {
  const { items, tax, customerId } = req.body;
  try {
    let totalAmount = 0;
    const currentDate = new Date();

    for (let item of items) {
      const product = await Product.findById(item.product);
      if (!product || product.stock < item.quantity) {
        return res.status(400).json({ message: `Invalid product or insufficient stock for ${product?.name}` });
      }

      let itemDiscount = item.discount || 0;
      const promotions = await Promotion.find({
        category: product.category,
        startDate: { $lte: currentDate },
        endDate: { $gte: currentDate },
        active: true,
      });

      if (promotions.length > 0) {
        const maxDiscount = Math.max(...promotions.map(p => p.discountPercentage));
        itemDiscount = Math.max(itemDiscount, maxDiscount);
      }

      totalAmount += item.quantity * item.price * (1 - itemDiscount / 100);
      product.stock -= item.quantity;
      await product.save();

      if (product.stock < 10) {
        await sendEmail(
          process.env.ADMIN_EMAIL || 'admin@example.com',
          'Low Stock Alert',
          `Product ${product.name} is low on stock. Current stock: ${product.stock}`
        );
      }

      item.discount = itemDiscount;
    }

    totalAmount += tax || 0;

    const billData = { items, totalAmount, tax, cashier: req.user._id };
    if (customerId) {
      billData.customer = customerId;
    }

    const bill = await Bill.create(billData);

    // Update customer loyalty points
    if (customerId) {
      const customer = await Customer.findById(customerId);
      if (customer) {
        customer.purchaseHistory.push(bill._id);
        customer.loyaltyPoints += Math.floor(totalAmount / 10); // 1 point per $10
        await customer.save();
      }
    }

    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBills = async (req, res) => {
  try {
    const bills = await Bill.find().populate('items.product').populate('cashier');
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBill, getBills };