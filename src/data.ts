import { Product, Supplier, Order, Booking, AuditLog, IndustryBlueprint } from './types';

export const SEED_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Dangote Foods & Agro',
    contactPerson: 'Alhaji Musa Dangote',
    phone: '+234 803 111 2222',
    email: 'musa@dangotegroup.com',
    outstandingDebt: 1250000,
    suppliedCategories: ['Grains', 'Sugar', 'Flour', 'Bakery Store'],
  },
  {
    id: 'sup-2',
    name: 'Emzor Pharmaceuticals Ltd',
    contactPerson: 'Dr. Stella Okoli',
    phone: '+234 1 460 0060',
    email: 'supplies@emzorpharma.com',
    outstandingDebt: 450000,
    suppliedCategories: ['Analgesics', 'Antimalarials', 'Syrups', 'Antibiotics'],
  },
  {
    id: 'sup-3',
    name: 'East African Beverages & Brews',
    contactPerson: 'Kamau Njoroge',
    phone: '+254 20 864 4000',
    email: 'kamau.njoroge@eabl.co.ke',
    outstandingDebt: 890000,
    suppliedCategories: ['Draft Drinks', 'Beers', 'Spirits', 'Soft Drinks'],
  },
  {
    id: 'sup-4',
    name: 'Lagos Agri-Hub Wholesale',
    contactPerson: 'Mrs. Funmi Adebayo',
    phone: '+234 812 555 7788',
    email: 'funmi@lagosagrihub.com',
    outstandingDebt: 0,
    suppliedCategories: ['Fresh Meat', 'Vegetables', 'Seasonings', 'Spices'],
  },
  {
    id: 'sup-5',
    name: 'Kigali Tech & Hosp Trading',
    contactPerson: 'Jean-Paul Habimana',
    phone: '+250 788 300 400',
    email: 'jp.habimana@tech-hosp-rw.com',
    outstandingDebt: 320000,
    suppliedCategories: ['Linen', 'Ambiance', 'Electronics', 'Toiletries'],
  }
];

export const BLUEPRINT_PRODUCTS: Record<IndustryBlueprint, Product[]> = {
  Retail: [
    { id: 'p-ret-1', name: 'Dangote Refined Sugar (50kg)', sku: 'RET-SUG-01', category: 'Grains', price: 68000, cost: 59000, stock: 45, minStock: 10, supplierId: 'sup-1' },
    { id: 'p-ret-2', name: 'Golden Penny Spaghetti (Pack of 20)', sku: 'RET-SPG-02', category: 'Pasta', price: 21500, cost: 18000, stock: 12, minStock: 15, supplierId: 'sup-1' },
    { id: 'p-ret-3', name: 'Indomie Instant Noodles (box of 40)', sku: 'RET-IND-03', category: 'Noodles', price: 14000, cost: 12200, stock: 8, minStock: 15, supplierId: 'sup-1' },
    { id: 'p-ret-4', name: 'Peak Milk Powder Tin (400g)', sku: 'RET-PEK-04', category: 'Provisions', price: 6500, cost: 5300, stock: 150, minStock: 30, supplierId: 'sup-4' },
    { id: 'p-ret-5', name: 'Milo Chocolate Drink Can (400g)', sku: 'RET-MIL-05', category: 'Provisions', price: 5800, cost: 4800, stock: 95, minStock: 25, supplierId: 'sup-4' },
    { id: 'p-ret-6', name: 'Golden Biscuit Packs (Box of 24)', sku: 'RET-GBS-06', category: 'Provisions', price: 4200, cost: 3500, stock: 5, minStock: 10, supplierId: 'sup-1' },
  ],
  Supermarket: [
    { id: 'p-sup-1', name: 'Dangote Refined Sugar (1kg Pack)', sku: 'SUP-SUG-01', category: 'Pantry', price: 1600, cost: 1300, stock: 320, minStock: 50, supplierId: 'sup-1' },
    { id: 'p-sup-2', name: 'Mamador Vegetable Oil (3 Liters)', sku: 'SUP-OIL-02', category: 'Pantry', price: 9800, cost: 8400, stock: 48, minStock: 15, supplierId: 'sup-4' },
    { id: 'p-sup-3', name: 'Golden Penny Flour (2kg)', sku: 'SUP-FLO-03', category: 'Baking', price: 3400, cost: 2900, stock: 90, minStock: 20, supplierId: 'sup-1' },
    { id: 'p-sup-4', name: 'Eva Premium Bottled Water (75cl x 12)', sku: 'SUP-EVA-04', category: 'Beverages', price: 2800, cost: 2200, stock: 110, minStock: 20, supplierId: 'sup-4' },
    { id: 'p-sup-5', name: 'Close Up Toothpaste (140g)', sku: 'SUP-CLU-05', category: 'Toiletries', price: 1200, cost: 950, stock: 200, minStock: 40, supplierId: 'sup-5' },
    { id: 'p-sup-6', name: 'Dettol Antiseptic Liquid (500ml)', sku: 'SUP-DET-06', category: 'Toiletries', price: 3100, cost: 2600, stock: 6, minStock: 20, supplierId: 'sup-5' },
  ],
  Pharmacy: [
    { id: 'p-pha-1', name: 'Emzor Paracetamol 500mg (96 Tabs)', sku: 'PHA-PAR-01', category: 'Analgesics', price: 1200, cost: 800, stock: 450, minStock: 50, expiryDate: '2026-11-20', batchNumber: 'EMZ-P9982', supplierId: 'sup-2' },
    { id: 'p-pha-2', name: 'Artemether + Lumefantrine (Malaria Cure)', sku: 'PHA-MAL-02', category: 'Antimalarials', price: 3500, cost: 2400, stock: 28, minStock: 30, expiryDate: '2026-07-15', batchNumber: 'MAL-A8701', supplierId: 'sup-2' },
    { id: 'p-pha-3', name: 'Amoxicillin Capsules 500mg', sku: 'PHA-AMX-03', category: 'Antibiotics', price: 4800, cost: 3600, stock: 80, minStock: 20, expiryDate: '2026-06-30', batchNumber: 'AMX-W1102', supplierId: 'sup-2' },
    { id: 'p-pha-4', name: 'Benylin Cough Syrup (100ml)', sku: 'PHA-BEN-04', category: 'Syrups', price: 2200, cost: 1700, stock: 65, minStock: 15, expiryDate: '2026-09-01', batchNumber: 'BEN-X5540', supplierId: 'sup-2' },
    { id: 'p-pha-5', name: 'Emzor Ibuprofen Suspension (100ml)', sku: 'PHA-IBU-05', category: 'Analgesics', price: 1900, cost: 1400, stock: 4, minStock: 15, expiryDate: '2026-08-10', batchNumber: 'IBU-Z0013', supplierId: 'sup-2' },
    { id: 'p-pha-6', name: 'Gofamic Vitamin C Chewable (60 Tabs)', sku: 'PHA-VIT-06', category: 'Vitamins', price: 1500, cost: 1100, stock: 120, minStock: 25, expiryDate: '2027-02-15', batchNumber: 'VIT-C3342', supplierId: 'sup-2' },
  ],
  Hospitality: [
    { id: 'p-hsp-1', name: 'Executive Suite - 1 Night Unit', sku: 'HSP-RM-EXE', category: 'Rooms', price: 120000, cost: 15000, stock: 12, minStock: 2, unit: 'Room' },
    { id: 'p-hsp-2', name: 'Deluxe Suite - 1 Night Unit', sku: 'HSP-RM-DEL', category: 'Rooms', price: 75000, cost: 8000, stock: 20, minStock: 3, unit: 'Room' },
    { id: 'p-hsp-3', name: 'Standard Room - 1 Night Unit', sku: 'HSP-RM-STD', category: 'Rooms', price: 45000, cost: 5000, stock: 35, minStock: 5, unit: 'Room' },
    { id: 'p-hsp-4', name: 'Linen & Laundry Charge', sku: 'HSP-SVC-LAU', category: 'Services', price: 8000, cost: 1500, stock: 1000, minStock: 0, unit: 'Service' },
    { id: 'p-hsp-5', name: 'Airport Shuttle Transportation', sku: 'HSP-SVC-APT', category: 'Services', price: 25000, cost: 10000, stock: 5, minStock: 1, unit: 'Booking' },
  ],
  Restaurant: [
    { id: 'p-res-1', name: 'Jollof Rice with Grilled Chicken', sku: 'RES-JOL-01', category: 'Main Meals', price: 4500, cost: 1800, stock: 120, minStock: 10, unit: 'Plate' },
    { id: 'p-res-2', name: 'Spicy Beef Suya Platter', sku: 'RES-SUY-02', category: 'Grills', price: 6000, cost: 2400, stock: 50, minStock: 5, unit: 'Portion' },
    { id: 'p-res-3', name: 'Nkwobi Traditional Delicacy', sku: 'RES-NKW-03', category: 'Specialties', price: 7500, cost: 3200, stock: 30, minStock: 4, unit: 'Plate' },
    { id: 'p-res-4', name: 'Chapman Cocktail Pitcher', sku: 'RES-CHA-04', category: 'Beverages', price: 5000, cost: 1500, stock: 80, minStock: 10, unit: 'Pitcher' },
    { id: 'p-res-5', name: 'Cold Bottle Guinness Stout (60cl)', sku: 'RES-GNS-05', category: 'Beverages', price: 1800, cost: 1200, stock: 9, minStock: 24, supplierId: 'sup-3', unit: 'Bottle' },
    { id: 'p-res-6', name: 'Spicy Goat Meat Asun (Portion)', sku: 'RES-ASN-06', category: 'Snacks', price: 5500, cost: 2300, stock: 45, minStock: 8, unit: 'Portion' },
  ],
  Hospital: [
    { id: 'p-hos-1', name: 'General Outpatient Consultation', sku: 'HOS-CON-GEN', category: 'Consultation', price: 15000, cost: 2000, stock: 1000, minStock: 0 },
    { id: 'p-hos-2', name: 'Paediatric Medical Consultation', sku: 'HOS-CON-PED', category: 'Consultation', price: 20000, cost: 2500, stock: 500, minStock: 0 },
    { id: 'p-hos-3', name: 'Full Ward Admission (Per Night)', sku: 'HOS-WAR-ADM', category: 'Admission', price: 40000, cost: 8000, stock: 25, minStock: 5 },
    { id: 'p-hos-4', name: 'Intravenous Flush Kit Line', sku: 'HOS-MED-FLS', category: 'Consumables', price: 3500, cost: 1200, stock: 180, minStock: 30 },
    { id: 'p-hos-5', name: 'Suture Dressing Care Pack', sku: 'HOS-MDS-SUT', category: 'Consumables', price: 6800, cost: 2500, stock: 4, minStock: 15 },
  ],
  Laboratory: [
    { id: 'p-lab-1', name: 'Full Blood Count (FBC) Medical Panel', sku: 'LAB-TST-FBC', category: 'Haematology', price: 18000, cost: 3500, stock: 1000, minStock: 0 },
    { id: 'p-lab-2', name: 'Malaria Smear Diagnostics Exam', sku: 'LAB-TST-MAL', category: 'Parasitology', price: 5500, cost: 1000, stock: 2000, minStock: 0 },
    { id: 'p-lab-3', name: 'Lipid Profile Specialty Report', sku: 'LAB-TST-LIP', category: 'Biochemistry', price: 25000, cost: 6000, stock: 500, minStock: 0 },
    { id: 'p-lab-4', name: 'Vacutainer Blood Collection Tubes (100x)', sku: 'LAB-EXP-VAC', category: 'Consumables', price: 15000, cost: 9000, stock: 48, minStock: 10, supplierId: 'sup-5' },
    { id: 'p-lab-5', name: 'Microscope Immersion Reagent (100ml)', sku: 'LAB-EXP-IMM', category: 'Reagents', price: 38000, cost: 28000, stock: 3, minStock: 5, supplierId: 'sup-5' },
  ],
  Warehouse: [
    { id: 'p-war-1', name: 'Premium Cement Sacks wholesale (50kg)', sku: 'WAR-CEM-01', category: 'Materials', price: 11000, cost: 9500, stock: 1200, minStock: 200, supplierId: 'sup-1' },
    { id: 'p-war-2', name: 'High-Density Steel Rebars (Single)', sku: 'WAR-STB-02', category: 'Materials', price: 18500, cost: 15000, stock: 450, minStock: 50, supplierId: 'sup-1' },
    { id: 'p-war-3', name: 'Wooden Storage Platform Pallets', sku: 'WAR-PLT-03', category: 'Storage', price: 25000, cost: 18000, stock: 90, minStock: 15, supplierId: 'sup-5' },
    { id: 'p-war-4', name: 'Polyethylene Stretch Wrap Industrial', sku: 'WAR-WRP-04', category: 'Packaging', price: 14500, cost: 11000, stock: 150, minStock: 25, supplierId: 'sup-5' },
    { id: 'p-war-5', name: 'Pallet Forkjack Jack-Grease Hub', sku: 'WAR-MNT-GRS', category: 'Maintenance', price: 8500, cost: 5000, stock: 2, minStock: 5, supplierId: 'sup-5' },
  ],
  Distribution: [
    { id: 'p-dis-1', name: 'Retail Bulk Flour Crates (10 Packs)', sku: 'DIS-FLR-01', category: 'Agri Bulk', price: 32000, cost: 27000, stock: 450, minStock: 50, supplierId: 'sup-1' },
    { id: 'p-dis-2', name: 'Bulk Cooking Palm Oil (25 Liters)', sku: 'DIS-PAL-02', category: 'Agri Bulk', price: 45000, cost: 38000, stock: 100, minStock: 15, supplierId: 'sup-4' },
    { id: 'p-dis-3', name: 'Canned Tomato Concentrate Pallets', sku: 'DIS-TOM-03', category: 'Groceries Pack', price: 128000, cost: 112000, stock: 35, minStock: 10, supplierId: 'sup-1' },
    { id: 'p-dis-4', name: 'Heavy Duty Shipping Fastener Bands', sku: 'DIS-PKG-FST', category: 'Shipping Supplies', price: 19500, cost: 15000, stock: 18, minStock: 5, supplierId: 'sup-5' },
  ],
  Salon: [
    { id: 'p-sal-1', name: 'Executive Mens Royal Shave & Haircut', sku: 'SAL-SRV-MSH', category: 'Mens Services', price: 12000, cost: 1000, stock: 1000, minStock: 0 },
    { id: 'p-sal-2', name: 'Ghana Braids Styling & Hair Care', sku: 'SAL-SRV-GHA', category: 'Womens Services', price: 25000, cost: 3000, stock: 1000, minStock: 0 },
    { id: 'p-sal-3', name: 'Nourishing Shea Butter Hair Treatment', sku: 'SAL-SRV-SHB', category: 'Treatments', price: 15000, cost: 4000, stock: 50, minStock: 5 },
    { id: 'p-sal-4', name: 'Organic Premium Shea Conditioner (1L)', sku: 'SAL-PRD-CND', category: 'Retail Products', price: 8500, cost: 6000, stock: 25, minStock: 5, supplierId: 'sup-4' },
    { id: 'p-sal-5', name: 'Professional Cordless Hair Trimmer', sku: 'SAL-PRD-CLP', category: 'Retail Products', price: 48000, cost: 38000, stock: 3, minStock: 5, supplierId: 'sup-5' },
  ],
};

export const INITIAL_BOOKINGS: Booking[] = [
  { id: 'bk-1', customerName: 'Chinedu Eze', roomOrTable: 'Suite 204 (Executive)', checkIn: '2026-06-10', checkOut: '2026-06-14', status: 'Confirmed', totalAmount: 480000, paymentStatus: 'Paid' },
  { id: 'bk-2', customerName: 'Fatoumata Diallo', roomOrTable: 'Room 102 (Standard)', checkIn: '2026-06-08', checkOut: '2026-06-11', status: 'Confirmed', totalAmount: 135000, paymentStatus: 'Unpaid' },
  { id: 'bk-3', customerName: 'Kofi Mensah', roomOrTable: 'Table 4 (VIP Terrace)', checkIn: '2026-06-09T18:00', checkOut: '2026-06-09T22:00', status: 'Completed', totalAmount: 55000, paymentStatus: 'Paid' },
  { id: 'bk-4', customerName: 'Yasmine Rwandaise', roomOrTable: 'Cabin Villa C-1', checkIn: '2026-06-15', checkOut: '2026-06-20', status: 'Confirmed', totalAmount: 600000, paymentStatus: 'Paid' },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    items: [{ id: 'item-1', productId: 'p-ret-1', name: 'Dangote Refined Sugar (50kg)', price: 68000, quantity: 2 }],
    total: 136000,
    paymentMethod: 'MobileMoney',
    referenceId: 'CRSS-TXN-880927',
    status: 'Completed',
    timestamp: '2026-06-09T06:12:00Z',
    branchName: 'Main Lagos Terminal',
    operator: 'Chidi Cashier'
  },
  {
    id: 'ord-102',
    items: [
      { id: 'item-2', productId: 'p-ret-4', name: 'Peak Milk Powder Tin (400g)', price: 6500, quantity: 4 },
      { id: 'item-3', productId: 'p-ret-5', name: 'Milo Chocolate Drink Can (400g)', price: 5800, quantity: 3 }
    ],
    total: 434000,
    paymentMethod: 'Cash',
    referenceId: 'CRSS-TXN-491102',
    status: 'Completed',
    timestamp: '2026-06-09T05:40:00Z',
    branchName: 'Main Lagos Terminal',
    operator: 'Chidi Cashier'
  },
  {
    id: 'ord-103',
    items: [{ id: 'item-4', productId: 'p-pha-2', name: 'Artemether + Lumefantrine (Malaria Cure)', price: 3500, quantity: 5 }],
    total: 17500,
    paymentMethod: 'BankTransfer',
    referenceId: 'CRSS-TXN-100293',
    status: 'Completed',
    timestamp: '2026-06-09T04:22:00Z',
    branchName: 'Kano Warehouse Depot',
    operator: 'Aisha pharmacist'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'aud-1002', timestamp: '2026-06-09T07:15:33Z', actor: 'John Owner (Superuser)', action: 'PROVISION_BLUEPRINT', module: 'CARSS-CORE', severity: 'INFO', details: 'Industry Blueprint compiled and isolated tenant containers initialized.' },
  { id: 'aud-1003', timestamp: '2026-06-09T06:45:00Z', actor: 'Chidi Cashier', action: 'START_SHIFT', module: 'CARSS-SHIFTS', severity: 'INFO', details: 'Cashier started shift with float balance amount ₦25,000.' },
  { id: 'aud-1004', timestamp: '2026-06-09T06:12:05Z', actor: 'Chidi Cashier', action: 'TRANSACTION_RECONCILED', module: 'CARSS-LEDGER', severity: 'INFO', details: 'Reconciled ₦136,000 via MobileMoney. CARSS ledger hash confirmed.' },
  { id: 'aud-1005', timestamp: '2026-06-09T05:30:11Z', actor: 'System Worker', action: 'EXPIRY_ALERT_TRIGGERED', module: 'CARSS-INTELLIGENCE', severity: 'WARNING', details: 'Batch AMX-W1102 Amoxicillin Capsules has 20 items approaching expiration.' }
];
