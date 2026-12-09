// Sample Smart Collective Sauda lots & farmer contributions (DEMO DATA)
// No real financial payouts or transactions are executed in this prototype.

export const COLLECTIVE_STAGES = [
  'Farmer Contributions',
  'Collective Lot Created',
  'Buyer Bidding',
  'Offer Selected',
  'Order Confirmed',
  'Produce Delivered',
  'Payment Recorded',
];

export const INITIAL_COLLECTIVE_LOTS = [
  {
    id: 'LOT-PUNE-2026-041',
    fpoName: 'Shivneri Farmer Producer Co. Ltd.',
    fpoLocation: 'Junnar & Ambegaon Cluster, Pune',
    commodityId: 'onion',
    variety: 'Red Nashik',
    grade: 'Grade A (Export)',
    pickupLocation: 'Narayangaon FPO Collection Center, Pune',
    targetQuantityQtl: 120,
    stageIndex: 2, // Buyer Bidding
    createdDate: '2026-12-08',
    dataStatus: 'DEMO SIMULATION',
    contributions: [
      { id: 'c-1', farmerName: 'Ramesh Pawar', village: 'Otur', quantityQtl: 35, moistureOrQualityNote: 'Cured 15 days, dry skin' },
      { id: 'c-2', farmerName: 'Sunita Shinde', village: 'Narayangaon', quantityQtl: 28, moistureOrQualityNote: 'Uniform 55mm+ bulb' },
      { id: 'c-3', farmerName: 'Vitthal Jadhav', village: 'Alephata', quantityQtl: 32, moistureOrQualityNote: 'Sorted & bagged' },
      { id: 'c-4', farmerName: 'Prakash Thorat', village: 'Manchar', quantityQtl: 25, moistureOrQualityNote: 'Clean cured stock' },
    ],
    bids: [
      { id: 'bid-101', buyerId: 'buyer-1', buyerName: 'Sahyadri Fresh Exports Pvt. Ltd.', buyerStatus: 'Demo Buyer', pricePerQtl: 2690, pickupIncluded: true, notes: 'Farm-gate truck pickup included; digital weighbridge at center', timestamp: '2026-12-09 09:30' },
      { id: 'bid-102', buyerId: 'buyer-3', buyerName: 'KrishiBasket Retail Supply Co.', buyerStatus: 'Demo Buyer', pricePerQtl: 2580, pickupIncluded: true, notes: 'Crate sorting preferred; payment within 48 hrs (demo)', timestamp: '2026-12-09 08:45' },
    ],
    selectedBidId: null,
  },
  {
    id: 'LOT-LATUR-2026-019',
    fpoName: 'Manjara Krishi Vikas FPO',
    fpoLocation: 'Ausa & Latur Cluster, Maharashtra',
    commodityId: 'soybean',
    variety: 'JS-335',
    grade: 'Grade A (Low Moisture <12%)',
    pickupLocation: 'Ausa FPO Warehouse, Latur',
    targetQuantityQtl: 200,
    stageIndex: 3, // Offer Selected
    createdDate: '2026-12-07',
    dataStatus: 'DEMO SIMULATION',
    contributions: [
      { id: 'c-5', farmerName: 'Balaji Patil', village: 'Ausa', quantityQtl: 65, moistureOrQualityNote: '10.8% moisture verified' },
      { id: 'c-6', farmerName: 'Kavita Deshmukh', village: 'Killari', quantityQtl: 55, moistureOrQualityNote: '11.2% moisture, cleaned' },
      { id: 'c-7', farmerName: 'Madhav Suryawanshi', village: 'Ujani', quantityQtl: 80, moistureOrQualityNote: '11.0% moisture' },
    ],
    bids: [
      { id: 'bid-201', buyerId: 'buyer-2', buyerName: 'Deccan Agro Millers & Traders', buyerStatus: 'Verification Pending', pricePerQtl: 4860, pickupIncluded: true, notes: 'Bulk mill pickup from FPO godown', timestamp: '2026-12-08 17:10' },
    ],
    selectedBidId: 'bid-201',
  },
  {
    id: 'LOT-SOL-2026-008',
    fpoName: 'Bhima Bhagwa Growers FPO',
    fpoLocation: 'Sangola & Pandharpur, Solapur',
    commodityId: 'pomegranate',
    variety: 'Bhagwa',
    grade: 'Grade A (250g+ Glossy)',
    pickupLocation: 'Sangola Packhouse, Solapur',
    targetQuantityQtl: 80,
    stageIndex: 1, // Collective Lot Created
    createdDate: '2026-12-09',
    dataStatus: 'DEMO SIMULATION',
    contributions: [
      { id: 'c-8', farmerName: 'Dattatray Mane', village: 'Sangola', quantityQtl: 30, moistureOrQualityNote: 'Residue-tested demo lot' },
      { id: 'c-9', farmerName: 'Sagar Kadam', village: 'Mangalwedha', quantityQtl: 22, moistureOrQualityNote: '250g+ Bhagwa graded' },
    ],
    bids: [],
    selectedBidId: null,
  },
];
