export type IndustryBlueprint =
  | 'Hospitality'
  | 'Retail'
  | 'Pharmacy'
  | 'Restaurant'
  | 'Hospital'
  | 'Laboratory'
  | 'Warehouse'
  | 'Distribution'
  | 'Salon'
  | 'Supermarket';

export interface Business {
  id: string;
  name: string;
  industry: IndustryBlueprint;
  country: string;
  phone: string;
  email: string;
  ownerName: string;
  subdomain: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  expiryDate?: string; // Critical for Pharmacy
  batchNumber?: string; // Critical for Pharmacy
  supplierId?: string;
  unit?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  outstandingDebt: number;
  suppliedCategories: string[];
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  paymentMethod: 'Cash' | 'Card' | 'MobileMoney' | 'BankTransfer';
  referenceId: string; // CARSS unique transactional reference
  status: 'Completed' | 'Pending' | 'Refunded';
  timestamp: string;
  branchName: string;
  operator: string;
}

export interface Booking {
  id: string;
  customerName: string;
  roomOrTable: string;
  checkIn: string;
  checkOut: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  totalAmount: number;
  paymentStatus: 'Paid' | 'Unpaid';
}

export interface Shift {
  id: string;
  staffName: string;
  startTime: string;
  endTime?: string;
  status: 'Active' | 'Closed';
  startingCash: number;
  endingCash?: number;
  actualSalesEarnings: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  module: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  details: string;
}

export interface StockTransfer {
  id: string;
  productName: string;
  fromBranch: string;
  toBranch: string;
  quantity: number;
  status: 'Pending' | 'Completed' | 'Rejected';
  timestamp: string;
}
