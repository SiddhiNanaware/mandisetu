// Order & Transaction Tracking Service (Prototype: Demo Orders)
// Future Integration: Supabase orders + Flask signed receipt generation.

import { INITIAL_ORDERS, ORDER_STEPS } from '../data/orders';

export const orderService = {
  getInitialOrders() {
    return INITIAL_ORDERS;
  },

  getOrderSteps() {
    return ORDER_STEPS;
  },

  generateDemoReceiptText(order, commodityName) {
    const totalValue = order.quantityQtl * order.agreedPricePerQtl;
    return [
      '====================================================',
      '        MANDISETU — DEMO TRANSACTION RECEIPT        ',
      '   (PROTOTYPE SAMPLE ONLY — NOT A REAL INVOICE)    ',
      '====================================================',
      `Order ID         : ${order.id}`,
      `Data Status      : ${order.dataStatus} (Simulated Prototype)`,
      `Created Date     : ${order.createdDate}`,
      `Current Stage    : ${ORDER_STEPS[order.currentStepIndex]}`,
      '----------------------------------------------------',
      `Commodity        : ${commodityName} (${order.variety})`,
      `Grade            : ${order.grade}`,
      `Quantity         : ${order.quantityQtl} Quintals`,
      `Agreed Rate      : INR ${order.agreedPricePerQtl} / Quintal`,
      `Estimated Gross  : INR ${totalValue}`,
      '----------------------------------------------------',
      `Seller / FPO     : ${order.sellerName}`,
      `Buyer            : ${order.buyerName} [${order.buyerStatus}]`,
      `Pickup Location  : ${order.pickupLocation}`,
      `Destination      : ${order.destinationMarket}`,
      '====================================================',
      'Notice: This receipt is generated from demo data for',
      'workflow demonstration. No real payment occurred.',
    ].join('\n');
  },
};
