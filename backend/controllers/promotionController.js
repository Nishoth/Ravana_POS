// const Promotion = require('../models/Promotion');

// const addPromotion = async (req, res) => {
//   const { name, description, discountPercentage, category, startDate, endDate } = req.body;
//   try {
//     const promotion = await Promotion.create({
//       name,
//       description,
//       discountPercentage,
//       category,
//       startDate,
//       endDate,
//     });
//     res.status(201).json(promotion);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const getPromotions = async (req, res) => {
//   try {
//     const promotions = await Promotion.find().populate('category');
//     res.json(promotions);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const updatePromotion = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const promotion = await Promotion.findByIdAndUpdate(id, req.body, { new: true });
//     if (!promotion) {
//       return res.status(404).json({ message: 'Promotion not found' });
//     }
//     res.json(promotion);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const deletePromotion = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const promotion = await Promotion.findByIdAndDelete(id);
//     if (!promotion) {
//       return res.status(404).json({ message: 'Promotion not found' });
//     }
//     res.json({ message: 'Promotion deleted' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = { addPromotion, getPromotions, updatePromotion, deletePromotion };