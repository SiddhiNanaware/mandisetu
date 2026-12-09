// Sample Orders & 8-Step Transaction Lifecycle (DEMO DATA ONLY)

export const ORDER_STEPS = [
  'Selling Request Created',
  'Buyer Interest Received',
  'Bid Submitted',
  'Offer Accepted',
  'Order Confirmed',
  'Produce Dispatched',
  'Delivery Completed',
  'Payment Recorded',
];

export const INITIAL_ORDERS = [
  {
    id: 'MS-ORD-2026-1042',
    commodityId: 'onion',
    variety: 'Red Nashik',
    grade: 'Grade A (Export)',
    quantityQtl: 45,
    agreedPricePerQtl: 2680,
    buyerId: 'buyer-1',
    buyerName: 'Sahyadri Fresh Exports Pvt. Ltd.',
    buyerStatus: 'Demo Buyer',
    sellerName: 'Ramesh Pawar (via Shivneri FPO)',
    pickupLocation: 'Narayangaon, Pune',
    destinationMarket: 'Navi Mumbai Export Packhouse',
    currentStepIndex: 5, // Produce Dispatched
    createdDate: '2026-12-06',
    dataStatus: 'DEMO',
    timeline: [
      { step: 'Selling Request Created', date: '2026-12-06 09:15', note: 'Farmer listed 45 qtl Grade A Red Nashik onion (Demo)' },
      { step: 'Buyer Interest Received', date: '2026-12-06 11:40', note: '2 demo buyers expressed interest' },
      { step: 'Bid Submitted', date: '2026-12-06 14:20', note: 'Sahyadri Fresh submitted ₹2,680/qtl bid' },
      { step: 'Offer Accepted', date: '2026-12-07 08:30', note: 'Accepted by seller & FPO coordinator' },
      { step: 'Order Confirmed', date: '2026-12-07 10:05', note: 'Digital lot reference locked (Demo)' },
      { step: 'Produce Dispatched', date: '2026-12-08 06:45', note: 'Weighbridge slip #WB-419 recorded at center' },
    ],
  },
  {
    id: 'MS-ORD-2026-1038',
    commodityId: 'soybean',
    variety: 'JS-335',
    grade: 'Grade A (Low Moisture <12%)',
    quantityQtl: 65,
    agreedPricePerQtl: 4860,
    buyerId: 'buyer-2',
    buyerName: 'Deccan Agro Millers & Traders',
    buyerStatus: 'Verification Pending',
    sellerName: 'Balaji Patil (via Manjara FPO)',
    pickupLocation: 'Ausa, Latur',
    destinationMarket: 'Latur Processing Gate',
    currentStepIndex: 7, // Payment Recorded
    createdDate: '2026-12-02',
    dataStatus: 'DEMO',
    timeline: [
      { step: 'Selling Request Created', date: '2026-12-02 10:00', note: 'Lot added to collective pool (Demo)' },
      { step: 'Buyer Interest Received', date: '2026-12-02 12:15', note: 'Deccan Agro reviewed moisture report' },
      { step: 'Bid Submitted', date: '2026-12-02 16:00', note: 'Bid ₹4,860/qtl submitted' },
      { step: 'Offer Accepted', date: '2026-12-03 09:00', note: 'FPO approved collective offer' },
      { step: 'Order Confirmed', date: '2026-12-03 11:30', note: 'Dispatch schedule confirmed' },
      { step: 'Produce Dispatched', date: '2026-12-04 07:20', note: 'Truck MH-24-T-8812 departed Ausa' },
      { step: 'Delivery Completed', date: '2026-12-04 13:10', note: '65.00 qtl received at mill gate' },
      { step: 'Payment Recorded', date: '2026-12-05 16:40', note: 'Demo settlement entry recorded for reference only' },
    ],
  },
];
