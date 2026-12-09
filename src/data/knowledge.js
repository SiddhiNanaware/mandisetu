// Knowledge Center, FAQ, and Transparent Data Center metadata

export const KNOWLEDGE_ARTICLES = [
  {
    id: 'compare-markets',
    titleKey: 'knowledge.card1Title',
    summaryKey: 'knowledge.card1Summary',
    pointsKey: 'knowledge.card1Points',
    readTime: '3 min',
    icon: 'Scale',
  },
  {
    id: 'understand-prices',
    titleKey: 'knowledge.card2Title',
    summaryKey: 'knowledge.card2Summary',
    pointsKey: 'knowledge.card2Points',
    readTime: '4 min',
    icon: 'BarChart3',
  },
  {
    id: 'net-realization',
    titleKey: 'knowledge.card3Title',
    summaryKey: 'knowledge.card3Summary',
    pointsKey: 'knowledge.card3Points',
    readTime: '3 min',
    icon: 'Calculator',
  },
  {
    id: 'collective-selling',
    titleKey: 'knowledge.card4Title',
    summaryKey: 'knowledge.card4Summary',
    pointsKey: 'knowledge.card4Points',
    readTime: '4 min',
    icon: 'Users',
  },
  {
    id: 'reliable-buyers',
    titleKey: 'knowledge.card5Title',
    summaryKey: 'knowledge.card5Summary',
    pointsKey: 'knowledge.card5Points',
    readTime: '3 min',
    icon: 'ShieldCheck',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'bid',
    title: 'New Demo Bid on LOT-PUNE-2026-041',
    message: 'Sahyadri Fresh Exports submitted a sample bid of ₹2,690/qtl for 120 qtl Red Nashik Onion.',
    time: '15 mins ago',
    read: false,
    tag: 'DEMO',
  },
  {
    id: 'notif-2',
    type: 'price',
    title: 'Market Price Snapshot Updated (Demo)',
    message: 'Lasalgaon APMC Onion Grade A modal price sample updated to ₹2,640/qtl.',
    time: '1 hour ago',
    read: false,
    tag: 'DEMO DATA',
  },
  {
    id: 'notif-3',
    type: 'collective',
    title: 'Collective Lot Pooling Active',
    message: 'Shivneri FPO reached 120/120 qtl target for Red Nashik Onion lot.',
    time: '3 hours ago',
    read: true,
    tag: 'DEMO',
  },
  {
    id: 'notif-4',
    type: 'order',
    title: 'Order MS-ORD-2026-1042 Dispatched',
    message: 'Weighbridge slip recorded in demo order tracker for 45 qtl Onion.',
    time: 'Yesterday',
    read: true,
    tag: 'DEMO',
  },
];
