export type OrderStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected'
  | 'In Process'
  | 'Picked'
  | 'Dispatched'
  | 'Delivered'
  | 'Invoiced'

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock'

export type InvoiceStatus = 'Paid' | 'Partially Paid' | 'Unpaid' | 'Overdue'

export type DispatchStatus = 'Preparing' | 'In Transit' | 'Delivered'

export type EntityStatus = 'Active' | 'Inactive' | 'On Hold' | 'Invited'

export type WarehouseOpsStatus = 'Operational' | 'Maintenance' | 'At Capacity'

export const sparkOrders = [12, 18, 14, 22, 19, 28, 24, 32]
export const sparkRevenue = [8, 12, 10, 16, 14, 20, 18, 26]
export const sparkDelivery = [70, 72, 78, 82, 85, 88, 90, 92]

export const cityPerformance = [
  {
    city: 'Karachi',
    orders: 168,
    revenue: 'PKR 18.4M',
    growth: '+14%',
    spark: [40, 48, 42, 55, 50, 62, 58, 70],
  },
  {
    city: 'Lahore',
    orders: 142,
    revenue: 'PKR 15.2M',
    growth: '+9%',
    spark: [35, 38, 44, 42, 50, 48, 55, 60],
  },
  {
    city: 'Islamabad',
    orders: 118,
    revenue: 'PKR 15.0M',
    growth: '+11%',
    spark: [28, 32, 30, 38, 36, 45, 42, 52],
  },
]

export const mobileOrders = [
  {
    id: 'ORD-2026-0435',
    customer: 'Brew & Co.',
    city: 'Karachi',
    amount: 'PKR 1,240,000',
    date: '20 Oct 2026',
    requiredBy: '15 Oct 2026',
    status: 'Pending' as OrderStatus,
  },
  {
    id: 'ORD-2026-0434',
    customer: 'Bean House',
    city: 'Lahore',
    amount: 'PKR 860,000',
    date: '12 Oct 2026',
    requiredBy: '18 Oct 2026',
    status: 'Approved' as OrderStatus,
  },
  {
    id: 'ORD-2026-0433',
    customer: 'Roast Lab PK',
    city: 'Islamabad',
    amount: 'PKR 720,500',
    date: '8 Oct 2026',
    requiredBy: '5 Oct 2026',
    status: 'In Process' as OrderStatus,
  },
  {
    id: 'ORD-2026-0432',
    customer: 'Urban Grind',
    city: 'Karachi',
    amount: 'PKR 520,000',
    date: '22 Oct 2026',
    requiredBy: '28 Oct 2026',
    status: 'Delivered' as OrderStatus,
  },
  {
    id: 'ORD-2026-0431',
    customer: 'Morning Cup',
    city: 'Lahore',
    amount: 'PKR 395,000',
    date: '3 Oct 2026',
    requiredBy: '10 Oct 2026',
    status: 'Pending' as OrderStatus,
  },
]

export const orderDetail = {
  id: 'ORD-2026-0435',
  customer: 'Brew & Co.',
  city: 'Karachi',
  date: '20 Oct 2026',
  delivery: '28 Oct 2026',
  amount: 'PKR 1,240,000',
  items: [
    {
      name: 'Ethiopia Yirgacheffe',
      detail: '25 kg bags × 20',
      amount: 'PKR 480,000',
      image:
        'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=120&h=120&fit=crop',
    },
    {
      name: 'Colombia Supremo',
      detail: '25 kg bags × 16',
      amount: 'PKR 360,000',
      image:
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=120&h=120&fit=crop',
    },
    {
      name: 'House Espresso Blend',
      detail: '25 kg bags × 14',
      amount: 'PKR 400,000',
      image:
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=120&h=120&fit=crop',
    },
  ],
}

export const warehouses = [
  {
    id: 'karachi',
    name: 'Karachi',
    operator: 'Rapid Logistics',
    totalStock: '48.2 MT',
    skus: 24,
    value: 'PKR 35.4M',
  },
  {
    id: 'lahore',
    name: 'Lahore',
    operator: 'Punjab Cold Chain',
    totalStock: '36.8 MT',
    skus: 21,
    value: 'PKR 28.1M',
  },
  {
    id: 'islamabad',
    name: 'Islamabad',
    operator: 'Capital Warehousing',
    totalStock: '29.4 MT',
    skus: 18,
    value: 'PKR 22.6M',
  },
]

export const inventoryItems = [
  {
    name: 'Ethiopia Yirgacheffe',
    sku: 'ETH-YRG-01',
    status: 'In Stock' as StockStatus,
    bags: 245,
    price: 'PKR 2,400/kg',
    warehouse: 'karachi',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=120&h=120&fit=crop',
  },
  {
    name: 'Colombia Supremo',
    sku: 'COL-SUP-02',
    status: 'In Stock' as StockStatus,
    bags: 180,
    price: 'PKR 2,150/kg',
    warehouse: 'karachi',
    image:
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=120&h=120&fit=crop',
  },
  {
    name: 'Brazil Santos',
    sku: 'BRA-SAN-03',
    status: 'Low Stock' as StockStatus,
    bags: 42,
    price: 'PKR 1,850/kg',
    warehouse: 'karachi',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&h=120&fit=crop',
  },
  {
    name: 'Kenya AA',
    sku: 'KEN-AA-05',
    status: 'Low Stock' as StockStatus,
    bags: 38,
    price: 'PKR 2,650/kg',
    warehouse: 'lahore',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=120&h=120&fit=crop',
  },
  {
    name: 'House Espresso Blend',
    sku: 'BLD-ESP-04',
    status: 'In Stock' as StockStatus,
    bags: 210,
    price: 'PKR 1,980/kg',
    warehouse: 'islamabad',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop',
  },
]

export const dispatches = [
  {
    id: 'DSP-8821',
    orderId: 'ORD-2026-0430',
    customer: 'Brew & Co.',
    city: 'Karachi',
    status: 'In Transit' as DispatchStatus,
    step: 2,
  },
  {
    id: 'DSP-8820',
    orderId: 'ORD-2026-0428',
    customer: 'Bean House',
    city: 'Lahore',
    status: 'Preparing' as DispatchStatus,
    step: 0,
  },
  {
    id: 'DSP-8819',
    orderId: 'ORD-2026-0425',
    customer: 'Roast Lab PK',
    city: 'Islamabad',
    status: 'Delivered' as DispatchStatus,
    step: 3,
  },
  {
    id: 'DSP-8818',
    orderId: 'ORD-2026-0422',
    customer: 'Urban Grind',
    city: 'Karachi',
    status: 'In Transit' as DispatchStatus,
    step: 2,
  },
]

export const invoiceDetail = {
  id: 'INV-2026-1092',
  status: 'Paid',
  customer: 'Brew & Co.',
  tin: 'TIN-39201847',
  invoiceDate: '27 Nov 2026',
  dueDate: '28 Nov 2026',
  items: [
    { product: 'Ethiopia Yirgacheffe', qty: 20, unit: 24000, amount: 480000 },
    { product: 'Colombia Supremo', qty: 16, unit: 22500, amount: 360000 },
    { product: 'House Espresso Blend', qty: 14, unit: 28571, amount: 400000 },
  ],
  subtotal: 1240000,
  taxRate: 8,
  tax: 99200,
  total: 1339200,
  paymentDate: '29 Nov 2026',
  paymentMethod: 'Bank Transfer',
}

export function formatPkr(value: number) {
  return `PKR ${value.toLocaleString('en-PK')}`
}

/** Desktop dashboard chart data */
export const cityChartData = [
  { city: 'Karachi', orders: 168, revenue: 18.4 },
  { city: 'Lahore', orders: 142, revenue: 15.2 },
  { city: 'Islamabad', orders: 118, revenue: 15.0 },
]

export const ordersTrend = [
  { month: 'Nov', orders: 310 },
  { month: 'Dec', orders: 340 },
  { month: 'Jan', orders: 355 },
  { month: 'Feb', orders: 380 },
  { month: 'Mar', orders: 405 },
  { month: 'Apr', orders: 428 },
]

export const recentOrders = [
  {
    id: 'ORD-2841',
    customer: 'Café Aroma',
    city: 'Karachi',
    status: 'Pending' as OrderStatus,
  },
  {
    id: 'ORD-2840',
    customer: 'Bean & Brew Co.',
    city: 'Lahore',
    status: 'Approved' as OrderStatus,
  },
  {
    id: 'ORD-2839',
    customer: 'Roast House PK',
    city: 'Islamabad',
    status: 'In Process' as OrderStatus,
  },
  {
    id: 'ORD-2838',
    customer: 'Urban Grind',
    city: 'Karachi',
    status: 'Delivered' as OrderStatus,
  },
  {
    id: 'ORD-2837',
    customer: 'Morning Cup Ltd',
    city: 'Lahore',
    status: 'Approved' as OrderStatus,
  },
]

export const desktopOrders = [
  {
    id: 'ORD-2841',
    customer: 'Café Aroma',
    city: 'Karachi',
    amount: 'PKR 485,000',
    status: 'Pending' as OrderStatus,
    date: '29 Nov 2026',
    requiredBy: '24 Nov 2026',
  },
  {
    id: 'ORD-2840',
    customer: 'Bean & Brew Co.',
    city: 'Lahore',
    amount: 'PKR 312,500',
    status: 'Approved' as OrderStatus,
    date: '26 Nov 2026',
    requiredBy: '25 Nov 2026',
  },
  {
    id: 'ORD-2839',
    customer: 'Roast House PK',
    city: 'Islamabad',
    amount: 'PKR 278,000',
    status: 'In Process' as OrderStatus,
    date: '27 Nov 2026',
    requiredBy: '25 Nov 2026',
  },
  {
    id: 'ORD-2838',
    customer: 'Urban Grind',
    city: 'Karachi',
    amount: 'PKR 520,000',
    status: 'Dispatched' as OrderStatus,
    date: '14 Nov 2026',
    requiredBy: '21 Nov 2026',
  },
  {
    id: 'ORD-2837',
    customer: 'Morning Cup Ltd',
    city: 'Lahore',
    amount: 'PKR 195,000',
    status: 'Picked' as OrderStatus,
    date: '13 Nov 2026',
    requiredBy: '20 Nov 2026',
  },
  {
    id: 'ORD-2836',
    customer: 'Espresso Lane',
    city: 'Islamabad',
    amount: 'PKR 410,000',
    status: 'Delivered' as OrderStatus,
    date: '28 Nov 2026',
    requiredBy: '29 Nov 2026',
  },
  {
    id: 'ORD-2835',
    customer: 'Coffee Collective',
    city: 'Karachi',
    amount: 'PKR 665,000',
    status: 'Invoiced' as OrderStatus,
    date: '12 Nov 2026',
    requiredBy: '18 Nov 2026',
  },
  {
    id: 'ORD-2834',
    customer: 'Latte Works',
    city: 'Lahore',
    amount: 'PKR 248,000',
    status: 'Approved' as OrderStatus,
    date: '18 Nov 2026',
    requiredBy: '22 Nov 2026',
  },
]

export const desktopInventory = [
  {
    product: 'Ethiopia Yirgacheffe',
    sku: 'ETH-YRG-01',
    category: 'Single Origin',
    bags: 420,
    reserved: 48,
    available: 372,
    status: 'In Stock' as StockStatus,
    location: 'Karachi (KHI)',
    warehouseCode: 'KHI-01',
  },
  {
    product: 'Colombia Supremo',
    sku: 'COL-SUP-02',
    category: 'Single Origin',
    bags: 286,
    reserved: 60,
    available: 226,
    status: 'In Stock' as StockStatus,
    location: 'Lahore (LHE)',
    warehouseCode: 'LHE-01',
  },
  {
    product: 'Brazil Santos',
    sku: 'BRA-SAN-03',
    category: 'Blend Base',
    bags: 95,
    reserved: 40,
    available: 55,
    status: 'Low Stock' as StockStatus,
    location: 'Karachi (KHI)',
    warehouseCode: 'KHI-01',
  },
  {
    product: 'House Espresso Blend',
    sku: 'BLD-ESP-04',
    category: 'Blend',
    bags: 510,
    reserved: 120,
    available: 390,
    status: 'In Stock' as StockStatus,
    location: 'Islamabad (ISB)',
    warehouseCode: 'ISB-01',
  },
  {
    product: 'Kenya AA',
    sku: 'KEN-AA-05',
    category: 'Single Origin',
    bags: 64,
    reserved: 22,
    available: 42,
    status: 'Low Stock' as StockStatus,
    location: 'Lahore (LHE)',
    warehouseCode: 'LHE-01',
  },
  {
    product: 'Guatemala Antigua',
    sku: 'GTM-ANT-06',
    category: 'Single Origin',
    bags: 188,
    reserved: 15,
    available: 173,
    status: 'In Stock' as StockStatus,
    location: 'Karachi (KHI)',
    warehouseCode: 'KHI-01',
  },
]

export const desktopInvoices = [
  {
    id: 'INV-1092',
    orderId: 'ORD-2835',
    customer: 'Coffee Collective',
    city: 'Karachi',
    date: '27 Nov 2026',
    amount: 'PKR 665,000',
    status: 'Paid' as InvoiceStatus,
  },
  {
    id: 'INV-1091',
    orderId: 'ORD-2832',
    customer: 'Bean & Brew Co.',
    city: 'Lahore',
    date: '26 Nov 2026',
    amount: 'PKR 390,000',
    status: 'Partially Paid' as InvoiceStatus,
  },
  {
    id: 'INV-1090',
    orderId: 'ORD-2828',
    customer: 'Café Aroma',
    city: 'Karachi',
    date: '25 Nov 2026',
    amount: 'PKR 455,000',
    status: 'Unpaid' as InvoiceStatus,
  },
  {
    id: 'INV-1089',
    orderId: 'ORD-2821',
    customer: 'Roast House PK',
    city: 'Islamabad',
    date: '20 Nov 2026',
    amount: 'PKR 278,000',
    status: 'Overdue' as InvoiceStatus,
  },
  {
    id: 'INV-1088',
    orderId: 'ORD-2819',
    customer: 'Urban Grind',
    city: 'Karachi',
    date: '19 Nov 2026',
    amount: 'PKR 520,000',
    status: 'Paid' as InvoiceStatus,
  },
  {
    id: 'INV-1087',
    orderId: 'ORD-2815',
    customer: 'Morning Cup Ltd',
    city: 'Lahore',
    date: '17 Nov 2026',
    amount: 'PKR 195,000',
    status: 'Partially Paid' as InvoiceStatus,
  },
]

export const warehouseList = [
  {
    code: 'KHI-01',
    name: 'Karachi Central Hub',
    city: 'Karachi',
    operator: 'Rapid Logistics',
    capacityMt: 65,
    usedMt: 48.2,
    capacityBags: 1000,
    skus: 24,
    value: 'PKR 35.4M',
    manager: 'Ayesha Khan',
    status: 'Operational' as WarehouseOpsStatus,
  },
  {
    code: 'LHE-01',
    name: 'Lahore Distribution Center',
    city: 'Lahore',
    operator: 'Punjab Cold Chain',
    capacityMt: 50,
    usedMt: 36.8,
    capacityBags: 600,
    skus: 21,
    value: 'PKR 28.1M',
    manager: 'Hassan Raza',
    status: 'Operational' as WarehouseOpsStatus,
  },
  {
    code: 'ISB-01',
    name: 'Islamabad Regional Store',
    city: 'Islamabad',
    operator: 'Capital Warehousing',
    capacityMt: 40,
    usedMt: 29.4,
    capacityBags: 900,
    skus: 18,
    value: 'PKR 22.6M',
    manager: 'Sana Malik',
    status: 'At Capacity' as WarehouseOpsStatus,
  },
  {
    code: 'KHI-02',
    name: 'Karachi Port Bonded',
    city: 'Karachi',
    operator: 'Flava In-House',
    capacityMt: 30,
    usedMt: 12.5,
    capacityBags: 400,
    skus: 9,
    value: 'PKR 9.8M',
    manager: 'Imran Qureshi',
    status: 'Maintenance' as WarehouseOpsStatus,
  },
]

export const customerList = [
  {
    id: 'CUS-1201',
    name: 'Brew & Co.',
    city: 'Karachi',
    segment: 'Café Chain',
    contact: 'Nadia Ahmed',
    phone: '+92 300 1112233',
    creditLimit: 'PKR 5.0M',
    outstanding: 'PKR 1.24M',
    ordersYtd: 42,
    status: 'Active' as EntityStatus,
  },
  {
    id: 'CUS-1202',
    name: 'Bean & Brew Co.',
    city: 'Lahore',
    segment: 'Wholesaler',
    contact: 'Omar Farooq',
    phone: '+92 321 4455667',
    creditLimit: 'PKR 3.5M',
    outstanding: 'PKR 390K',
    ordersYtd: 31,
    status: 'Active' as EntityStatus,
  },
  {
    id: 'CUS-1203',
    name: 'Roast House PK',
    city: 'Islamabad',
    segment: 'Roastery',
    contact: 'Fatima Noor',
    phone: '+92 333 7788990',
    creditLimit: 'PKR 2.0M',
    outstanding: 'PKR 278K',
    ordersYtd: 24,
    status: 'Active' as EntityStatus,
  },
  {
    id: 'CUS-1204',
    name: 'Urban Grind',
    city: 'Karachi',
    segment: 'Café Chain',
    contact: 'Bilal Shah',
    phone: '+92 301 2233445',
    creditLimit: 'PKR 4.0M',
    outstanding: 'PKR 0',
    ordersYtd: 38,
    status: 'Active' as EntityStatus,
  },
  {
    id: 'CUS-1205',
    name: 'Morning Cup Ltd',
    city: 'Lahore',
    segment: 'Office Supply',
    contact: 'Hira Latif',
    phone: '+92 345 5566778',
    creditLimit: 'PKR 1.5M',
    outstanding: 'PKR 195K',
    ordersYtd: 18,
    status: 'On Hold' as EntityStatus,
  },
  {
    id: 'CUS-1206',
    name: 'Coffee Collective',
    city: 'Karachi',
    segment: 'Wholesaler',
    contact: 'Zain Ali',
    phone: '+92 312 8899001',
    creditLimit: 'PKR 6.0M',
    outstanding: 'PKR 0',
    ordersYtd: 55,
    status: 'Active' as EntityStatus,
  },
  {
    id: 'CUS-1207',
    name: 'Latte Works',
    city: 'Lahore',
    segment: 'Café Chain',
    contact: 'Maryam Iqbal',
    phone: '+92 334 1122334',
    creditLimit: 'PKR 2.5M',
    outstanding: 'PKR 248K',
    ordersYtd: 21,
    status: 'Inactive' as EntityStatus,
  },
]

export const productCatalog = [
  {
    sku: 'ETH-YRG-01',
    name: 'Ethiopia Yirgacheffe',
    category: 'Single Origin',
    origin: 'Ethiopia',
    roast: 'Light',
    priceKg: 'PKR 2,400',
    bagSize: '25 kg',
    status: 'Active' as EntityStatus,
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=120&h=120&fit=crop',
  },
  {
    sku: 'COL-SUP-02',
    name: 'Colombia Supremo',
    category: 'Single Origin',
    origin: 'Colombia',
    roast: 'Medium',
    priceKg: 'PKR 2,150',
    bagSize: '25 kg',
    status: 'Active' as EntityStatus,
    image:
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=120&h=120&fit=crop',
  },
  {
    sku: 'BRA-SAN-03',
    name: 'Brazil Santos',
    category: 'Blend Base',
    origin: 'Brazil',
    roast: 'Medium',
    priceKg: 'PKR 1,850',
    bagSize: '25 kg',
    status: 'Active' as EntityStatus,
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&h=120&fit=crop',
  },
  {
    sku: 'BLD-ESP-04',
    name: 'House Espresso Blend',
    category: 'Blend',
    origin: 'Multi',
    roast: 'Dark',
    priceKg: 'PKR 1,980',
    bagSize: '25 kg',
    status: 'Active' as EntityStatus,
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=120&h=120&fit=crop',
  },
  {
    sku: 'KEN-AA-05',
    name: 'Kenya AA',
    category: 'Single Origin',
    origin: 'Kenya',
    roast: 'Medium-Light',
    priceKg: 'PKR 2,650',
    bagSize: '25 kg',
    status: 'Active' as EntityStatus,
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop',
  },
  {
    sku: 'GTM-ANT-06',
    name: 'Guatemala Antigua',
    category: 'Single Origin',
    origin: 'Guatemala',
    roast: 'Medium',
    priceKg: 'PKR 2,300',
    bagSize: '25 kg',
    status: 'Inactive' as EntityStatus,
    image:
      'https://images.unsplash.com/photo-1498804103071-b02417ffadb3?w=120&h=120&fit=crop',
  },
]

export const teamUsers = [
  {
    id: 'USR-01',
    name: 'Nida Mehmood',
    email: 'nida@flava.pk',
    role: 'National Manager',
    city: 'Karachi',
    team: 'Leadership',
    lastActive: 'Just now',
    status: 'Active' as EntityStatus,
  },
  {
    id: 'USR-02',
    name: 'Ayesha Khan',
    email: 'ayesha@flava.pk',
    role: 'Warehouse Manager',
    city: 'Karachi',
    team: 'Operations',
    lastActive: '12 min ago',
    status: 'Active' as EntityStatus,
  },
  {
    id: 'USR-03',
    name: 'Hassan Raza',
    email: 'hassan@flava.pk',
    role: 'Warehouse Manager',
    city: 'Lahore',
    team: 'Operations',
    lastActive: '1 hr ago',
    status: 'Active' as EntityStatus,
  },
  {
    id: 'USR-04',
    name: 'Sara Bhatti',
    email: 'sara@flava.pk',
    role: 'Sales Lead',
    city: 'Islamabad',
    team: 'Sales',
    lastActive: 'Today',
    status: 'Active' as EntityStatus,
  },
  {
    id: 'USR-05',
    name: 'Ali Rehman',
    email: 'ali@flava.pk',
    role: 'Dispatch Coordinator',
    city: 'Karachi',
    team: 'Logistics',
    lastActive: 'Yesterday',
    status: 'Active' as EntityStatus,
  },
  {
    id: 'USR-06',
    name: 'Mehreen Zahid',
    email: 'mehreen@flava.pk',
    role: 'Finance Analyst',
    city: 'Lahore',
    team: 'Finance',
    lastActive: '2 days ago',
    status: 'Invited' as EntityStatus,
  },
  {
    id: 'USR-07',
    name: 'Usman Tariq',
    email: 'usman@flava.pk',
    role: 'City Manager',
    city: 'Islamabad',
    team: 'Sales',
    lastActive: '5 days ago',
    status: 'Inactive' as EntityStatus,
  },
]

export const reportSummary = [
  {
    title: 'Monthly Revenue',
    value: 'PKR 48.6M',
    change: '+18%',
    up: true,
    detail: 'Oct 2026 vs Sep 2026',
  },
  {
    title: 'Order Fulfillment',
    value: '94.2%',
    change: '+3.1%',
    up: true,
    detail: 'On-time across 3 cities',
  },
  {
    title: 'Avg. Order Value',
    value: 'PKR 386K',
    change: '+7%',
    up: true,
    detail: 'B2B wholesale baskets',
  },
  {
    title: 'Credit Exposure',
    value: 'PKR 2.35M',
    change: '-12%',
    up: true,
    detail: 'Outstanding receivables',
  },
]

export const reportByCity = [
  {
    city: 'Karachi',
    orders: 168,
    revenue: 'PKR 18.4M',
    fulfillment: '95%',
    returns: '1.2%',
  },
  {
    city: 'Lahore',
    orders: 142,
    revenue: 'PKR 15.2M',
    fulfillment: '93%',
    returns: '1.8%',
  },
  {
    city: 'Islamabad',
    orders: 118,
    revenue: 'PKR 15.0M',
    fulfillment: '94%',
    returns: '0.9%',
  },
]

export const receiptList = [
  {
    id: 'RCP-441',
    invoiceId: 'INV-1092',
    customer: 'Coffee Collective',
    amount: 'PKR 665,000',
    method: 'Bank Transfer',
    date: '29 Nov 2026',
  },
  {
    id: 'RCP-440',
    invoiceId: 'INV-1088',
    customer: 'Urban Grind',
    amount: 'PKR 520,000',
    method: 'Bank Transfer',
    date: '21 Nov 2026',
  },
  {
    id: 'RCP-439',
    invoiceId: 'INV-1085',
    customer: 'Brew & Co.',
    amount: 'PKR 310,000',
    method: 'Cheque',
    date: '16 Nov 2026',
  },
]

export const paymentList = [
  {
    id: 'PAY-771',
    customer: 'Bean & Brew Co.',
    amount: 'PKR 195,000',
    toward: 'INV-1091',
    status: 'Partially Paid' as InvoiceStatus,
    date: '26 Nov 2026',
  },
  {
    id: 'PAY-770',
    customer: 'Morning Cup Ltd',
    amount: 'PKR 95,000',
    toward: 'INV-1087',
    status: 'Partially Paid' as InvoiceStatus,
    date: '18 Nov 2026',
  },
  {
    id: 'PAY-769',
    customer: 'Coffee Collective',
    amount: 'PKR 665,000',
    toward: 'INV-1092',
    status: 'Paid' as InvoiceStatus,
    date: '29 Nov 2026',
  },
]
