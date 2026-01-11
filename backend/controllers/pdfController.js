const pdfMake = require('pdfmake/build/pdfmake');
const Bill = require('../models/Bill');

const fonts = {
  Roboto: {
    normal: 'fonts/Roboto-Regular.ttf',
    bold: 'fonts/Roboto-Medium.ttf',
    italics: 'fonts/Roboto-Italic.ttf',
    bolditalics: 'fonts/Roboto-MediumItalic.ttf'
  }
};

const generateInvoicePDF = async (req, res) => {
  const { billId } = req.params;
  try {
    const bill = await Bill.findById(billId).populate('items.product').populate('cashier');
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }

    const docDefinition = {
      content: [
        { text: 'RetailFlow Invoice', style: 'header' },
        { text: `Bill ID: ${bill._id}`, margin: [0, 10] },
        { text: `Date: ${new Date(bill.createdAt).toLocaleDateString()}`, margin: [0, 5] },
        { text: `Cashier: ${bill.cashier.name}`, margin: [0, 5] },
        { text: 'Items:', style: 'subheader', margin: [0, 10] },
        {
          table: {
            headerRows: 1,
            widths: ['*', 'auto', 'auto', 'auto'],
            body: [
              ['Product', 'Quantity', 'Price', 'Total'],
              ...bill.items.map(item => [
                item.product.name,
                item.quantity,
                `$${item.price.toFixed(2)}`,
                `$${(item.quantity * item.price * (1 - (item.discount || 0) / 100)).toFixed(2)}`
              ])
            ]
          }
        },
        { text: `Tax: $${bill.tax.toFixed(2)}`, margin: [0, 10] },
        { text: `Total Amount: $${bill.totalAmount.toFixed(2)}`, style: 'subheader', margin: [0, 5] }
      ],
      styles: {
        header: { fontSize: 18, bold: true, alignment: 'center', margin: [0, 0, 0, 20] },
        subheader: { fontSize: 14, bold: true }
      },
      defaultStyle: {
        font: 'Roboto'
      }
    };

    const pdfDoc = new pdfMake.createPdf(docDefinition, null, fonts);
    pdfDoc.getBuffer((buffer) => {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=invoice-${billId}.pdf`);
      res.send(buffer);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateInvoicePDF };