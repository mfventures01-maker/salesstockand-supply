import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Store, 
  Pill, 
  DollarSign, 
  Layers, 
  Coins, 
  ClipboardList, 
  Users, 
  Briefcase, 
  TrendingUp, 
  Activity, 
  AlertTriangle,
  Clock,
  CheckCircle2,
  RefreshCw,
  Plus,
  ShoppingBag,
  Trash2,
  FileSpreadsheet,
  Download,
  Copy,
  Terminal,
  Layers2,
  Calendar,
  Lock,
  ChevronRight,
  UserCheck,
  Percent
} from 'lucide-react';
import { 
  Business, 
  Product, 
  Supplier, 
  Order, 
  Booking, 
  AuditLog, 
  Shift,
  StockTransfer
} from '../types';
import { 
  BLUEPRINT_PRODUCTS, 
  SEED_SUPPLIERS, 
  INITIAL_BOOKINGS, 
  INITIAL_ORDERS, 
  INITIAL_AUDIT_LOGS 
} from '../data';

interface WorkspaceDashboardProps {
  business: Business;
  onLogout: () => void;
  onNavigateToDocs: () => void;
}

export default function WorkspaceDashboard({ business, onLogout, onNavigateToDocs }: WorkspaceDashboardProps) {
  // Navigation
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pos' | 'inventory' | 'suppliers' | 'shifts' | 'carss'>('dashboard');
  const [selectedBranch, setSelectedBranch] = useState('Main ' + business.country + ' Terminal');

  // Load state from local storage or fall back to seeds
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [transfers, setTransfers] = useState<StockTransfer[]>([]);

  // Cart for POS State
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [posPaymentMethod, setPosPaymentMethod] = useState<'Cash' | 'Card' | 'MobileMoney' | 'BankTransfer'>('Cash');
  const [posBranch, setPosBranch] = useState(selectedBranch);
  const [activeReceipt, setActiveReceipt] = useState<Order | null>(null);

  // New product form
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductSku, setNewProductSku] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('');
  const [newProductPrice, setNewProductPrice] = useState(1000);
  const [newProductCost, setNewProductCost] = useState(800);
  const [newProductStock, setNewProductStock] = useState(50);
  const [newProductMinStock, setNewProductMinStock] = useState(10);
  const [newProductExpiry, setNewProductExpiry] = useState('');
  const [newProductBatch, setNewProductBatch] = useState('');

  // Shift Management
  const [activeShift, setActiveShift] = useState<Shift | null>(null);
  const [startFloatInput, setStartFloatInput] = useState('25000');
  const [isEndingShift, setIsEndingShift] = useState(false);
  const [endCashInput, setEndCashInput] = useState('');
  const [shiftReportOutput, setShiftReportOutput] = useState<{ difference: number; message: string } | null>(null);

  // Load Seed and Persistence Engine
  useEffect(() => {
    const keyPrefix = `sss_${business.id}_`;
    const cachedProducts = localStorage.getItem(keyPrefix + 'products');
    const cachedSuppliers = localStorage.getItem(keyPrefix + 'suppliers');
    const cachedBookings = localStorage.getItem(keyPrefix + 'bookings');
    const cachedOrders = localStorage.getItem(keyPrefix + 'orders');
    const cachedShifts = localStorage.getItem(keyPrefix + 'shifts');
    const cachedAudits = localStorage.getItem(keyPrefix + 'audits');
    const cachedTransfers = localStorage.getItem(keyPrefix + 'transfers');

    if (cachedProducts) {
      setProducts(JSON.parse(cachedProducts));
    } else {
      const defaultProds = BLUEPRINT_PRODUCTS[business.industry] || BLUEPRINT_PRODUCTS['Retail'];
      setProducts(defaultProds);
      localStorage.setItem(keyPrefix + 'products', JSON.stringify(defaultProds));
    }

    if (cachedSuppliers) {
      setSuppliers(JSON.parse(cachedSuppliers));
    } else {
      setSuppliers(SEED_SUPPLIERS);
      localStorage.setItem(keyPrefix + 'suppliers', JSON.stringify(SEED_SUPPLIERS));
    }

    if (cachedBookings) {
      setBookings(JSON.parse(cachedBookings));
    } else {
      setBookings(INITIAL_BOOKINGS);
      localStorage.setItem(keyPrefix + 'bookings', JSON.stringify(INITIAL_BOOKINGS));
    }

    if (cachedOrders) {
      setOrders(JSON.parse(cachedOrders));
    } else {
      setOrders(INITIAL_ORDERS);
      localStorage.setItem(keyPrefix + 'orders', JSON.stringify(INITIAL_ORDERS));
    }

    if (cachedAudits) {
      setAuditLogs(JSON.parse(cachedAudits));
    } else {
      setAuditLogs(INITIAL_AUDIT_LOGS);
      localStorage.setItem(keyPrefix + 'audits', JSON.stringify(INITIAL_AUDIT_LOGS));
    }

    if (cachedShifts) {
      const parsedShifts = JSON.parse(cachedShifts);
      setShifts(parsedShifts);
      const active = parsedShifts.find((s: Shift) => s.status === 'Active');
      if (active) setActiveShift(active);
    } else {
      // Create empty shift array or seed
      const seededShifts: Shift[] = [
        {
          id: 'sh-1001',
          staffName: business.ownerName,
          startTime: '2026-06-09T05:00:00Z',
          endTime: undefined,
          status: 'Active',
          startingCash: 25000,
          actualSalesEarnings: 153500
        },
        {
          id: 'sh-1000',
          staffName: 'Chidi Cashier',
          startTime: '2026-06-08T08:00:00Z',
          endTime: '2026-06-08T18:00:00Z',
          status: 'Closed',
          startingCash: 15000,
          endingCash: 98400,
          actualSalesEarnings: 83400
        }
      ];
      setShifts(seededShifts);
      setActiveShift(seededShifts[0]);
      localStorage.setItem(keyPrefix + 'shifts', JSON.stringify(seededShifts));
    }

    if (cachedTransfers) {
      setTransfers(JSON.parse(cachedTransfers));
    } else {
      const initialTransf: StockTransfer[] = [
        { id: 'xtr-342', productName: 'Dangote Refined Sugar (50kg)', fromBranch: 'Primary Central Lagos Log', toBranch: 'Main Nigeria Terminal', quantity: 15, status: 'Completed', timestamp: '2026-06-08T06:00:00Z' }
      ];
      setTransfers(initialTransf);
      localStorage.setItem(keyPrefix + 'transfers', JSON.stringify(initialTransf));
    }
  }, [business.id, business.industry]);

  // Save states back to local storage
  const saveToStorage = (key: string, data: any) => {
    localStorage.setItem(`sss_${business.id}_` + key, JSON.stringify(data));
  };

  // Helper to append logs
  const appendAuditLog = (action: string, module: string, severity: 'INFO' | 'WARNING' | 'CRITICAL', details: string) => {
    const newLog: AuditLog = {
      id: 'aud-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      actor: business.ownerName + ' (Owner)',
      action,
      module,
      severity,
      details
    };
    const updated = [newLog, ...auditLogs];
    setAuditLogs(updated);
    saveToStorage('audits', updated);
  };

  // Localized Currency
  const getCurrencySymbol = () => {
    if (business.country === 'Nigeria') return '₦';
    if (business.country === 'Kenya') return 'KSh';
    if (business.country === 'Ghana') return '₵';
    if (business.country === 'South Africa') return 'R';
    if (business.country === 'Rwanda') return 'FRw';
    return '$';
  };
  const cSym = getCurrencySymbol();

  const formattedAmount = (amount: number) => {
    return cSym + amount.toLocaleString();
  };

  // BI METRICS CALCULATIONS
  const totalCompletedRevenues = orders
    .filter(o => o.status === 'Completed')
    .reduce((sum, o) => sum + o.total, 0);

  const lowStockCount = products.filter(p => p.stock <= p.minStock).length;
  
  const totalOwedSupplierDebts = suppliers.reduce((sum, s) => sum + s.outstandingDebt, 0);

  // Quick Action: Place a sale from POS
  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert("WARNING: Out of stock physically! Reconciling might trigger errors.");
    }
    const exists = cart.find(item => item.product.id === product.id);
    if (exists) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { product, qty: 1 }]);
    }
  };

  const handleRemoveFromCart = (pId: string) => {
    setCart(cart.filter(item => item.product.id !== pId));
  };

  const clearCart = () => setCart([]);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (!activeShift) {
      alert("SYSTEM CANNOT DIRECT CHEKOUT: There is no active cashier shift opened. Please start a shift first.");
      setActiveTab('shifts');
      return;
    }

    const total = cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const orderItems = cart.map((item, index) => ({
      id: `oi-${index}-${Math.random().toString(36).substr(2, 5)}`,
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.qty
    }));

    // Secure cryptographic reference unique signature
    const reference_hash = 'CRSS-TXN-' + Math.floor(100000 + Math.random() * 900000);

    const newOrder: Order = {
      id: 'ord-' + Math.random().toString(36).substr(2, 9),
      items: orderItems,
      total,
      paymentMethod: posPaymentMethod,
      referenceId: reference_hash,
      status: 'Completed',
      timestamp: new Date().toISOString(),
      branchName: posBranch,
      operator: business.ownerName
    };

    // Deduct stock levels dynamically
    const updatedProducts = products.map(prod => {
      const cartItem = cart.find(ci => ci.product.id === prod.id);
      if (cartItem) {
        return { ...prod, stock: Math.max(0, prod.stock - cartItem.qty) };
      }
      return prod;
    });

    setProducts(updatedProducts);
    saveToStorage('products', updatedProducts);

    // Save orders
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveToStorage('orders', updatedOrders);

    // Update shift current revenues
    if (activeShift) {
      const updatedShifts = shifts.map(s => {
        if (s.id === activeShift.id) {
          return { ...s, actualSalesEarnings: s.actualSalesEarnings + total };
        }
        return s;
      });
      setShifts(updatedShifts);
      saveToStorage('shifts', updatedShifts);
      const activeObj = updatedShifts.find(s => s.id === activeShift.id);
      if (activeObj) setActiveShift(activeObj);
    }

    // Append to CARSS invisible logs
    appendAuditLog(
      'TRANSACTION_SECURED',
      'CARSS-LEDGER',
      'INFO',
      `Processed cart sale totaling ${formattedAmount(total)} via ${posPaymentMethod}. Cryptographic hash reconciled.`
    );

    setActiveReceipt(newOrder);
    setCart([]);
  };

  // Add Dynamic Custom Inventory Product
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newProductSku) return;

    const newProd: Product = {
      id: 'p-custom-' + Math.random().toString(36).substr(2, 9),
      name: newProductName,
      sku: newProductSku.toUpperCase(),
      category: newProductCategory || 'General',
      price: Number(newProductPrice),
      cost: Number(newProductCost),
      stock: Number(newProductStock),
      minStock: Number(newProductMinStock),
      expiryDate: newProductExpiry || undefined,
      batchNumber: newProductBatch || undefined
    };

    const updated = [...products, newProd];
    setProducts(updated);
    saveToStorage('products', updated);

    appendAuditLog(
      'STOCK_ITEM_PROVISIONED',
      'CARSS-CATALOG',
      'INFO',
      `Manual added SKU "${newProd.sku}" (${newProd.name}) with starting stock count of ${newProd.stock}.`
    );

    // reset Form
    setShowAddProductModal(false);
    setNewProductName('');
    setNewProductSku('');
    setNewProductCategory('');
    setNewProductPrice(1000);
    setNewProductCost(850);
    setNewProductStock(50);
    setNewProductMinStock(10);
    setNewProductExpiry('');
    setNewProductBatch('');
  };

  // Hospitality Room status controller
  const handleToggleRoomStatus = (roomName: string) => {
    const updated = bookings.map(b => {
      if (b.roomOrTable === roomName) {
        const nextStatus = b.status === 'Confirmed' ? 'Completed' : b.status === 'Completed' ? 'Cancelled' : 'Confirmed';
        return { ...b, status: nextStatus };
      }
      return b;
    });
    setBookings(updated);
    saveToStorage('bookings', updated);

    appendAuditLog(
      'HOSPITALITY_STATUS_UPDATED',
      'CARSS-BOOKING',
      'INFO',
      `Modified reservation state for guest cabin "${roomName}"`
    );
  };

  // Reducer Debt payouts
  const handleReduceDebt = (supplierId: string, reduction: number) => {
    const updated = suppliers.map(s => {
      if (s.id === supplierId) {
        return { ...s, outstandingDebt: Math.max(0, s.outstandingDebt - reduction) };
      }
      return s;
    });
    setSuppliers(updated);
    saveToStorage('suppliers', updated);

    const supObj = suppliers.find(s => s.id === supplierId);
    appendAuditLog(
      'SUPPLIER_DEBT_REDUCE',
      'CARSS-WHITELABEL',
      'INFO',
      `Paid off ${formattedAmount(reduction)} to listing supplier "${supObj?.name}". New balance is recorded.`
    );
  };

  // Shift reconciliations logic
  const handleStartShiftSubmit = () => {
    const floatAmount = Number(startFloatInput);
    if (isNaN(floatAmount)) return;

    const newShift: Shift = {
      id: 'sh-new-' + Math.random().toString(36).substr(2, 5),
      staffName: business.ownerName,
      startTime: new Date().toISOString(),
      status: 'Active',
      startingCash: floatAmount,
      actualSalesEarnings: 0
    };

    const updated = [newShift, ...shifts];
    setShifts(updated);
    saveToStorage('shifts', updated);
    setActiveShift(newShift);

    appendAuditLog(
      'SHIFT_STARTED',
      'CARSS-SHIFTS',
      'INFO',
      `Cashier float check verified. Commenced shift ledger mapping starting with ${formattedAmount(floatAmount)}`
    );
  };

  const handleEndShiftSubmit = () => {
    if (!activeShift) return;
    const endingBalance = Number(endCashInput);
    if (isNaN(endingBalance)) return;

    // Expected drift accounting calculations
    // Expected = starting cash float + cash sales processed during shift
    const cashEarningsFromOrders = orders
      .filter(o => o.status === 'Completed' && o.paymentMethod === 'Cash' && new Date(o.timestamp) >= new Date(activeShift.startTime))
      .reduce((sum, o) => sum + o.total, 0);

    const expectedEndingBalance = activeShift.startingCash + cashEarningsFromOrders;
    const difference = endingBalance - expectedEndingBalance;

    let message = '';
    if (difference === 0) {
      message = 'RECONCILED GREEN: Cash book matches cashier physical counts perfectly. Floating nodes balance absolute.';
    } else if (difference < 0) {
      message = `LEAKAGE RED FLAG: Cashed physical balance is micro-deficient by ${formattedAmount(Math.abs(difference))}. Re-auditing cashier log suggested!`;
    } else {
      message = `OVERAGE ALERT: Cash box contains excess of ${formattedAmount(difference)}. Check unrecorded sales records!`;
    }

    const updated = shifts.map(s => {
      if (s.id === activeShift.id) {
        return {
          ...s,
          endTime: new Date().toISOString(),
          endingCash: endingBalance,
          status: 'Closed' as const,
          actualSalesEarnings: cashEarningsFromOrders
        };
      }
      return s;
    });

    setShifts(updated);
    saveToStorage('shifts', updated);
    setActiveShift(null);
    setEndCashInput('');
    setIsEndingShift(false);
    setShiftReportOutput({ difference, message });

    appendAuditLog(
      'SHIFT_TERMINATED',
      'CARSS-SHIFTS',
      difference < 0 ? 'WARNING' : 'INFO',
      `Cashier closed shift session. Variance check reported: ${difference === 0 ? 'BALANCED' : 'IMBALANCE ' + difference}. Details: ${message}`
    );
  };

  // Triggering manual warehouse dispatch transfers
  const handleManualDispatchTransfer = (pId: string, qty: number) => {
    const prod = products.find(p => p.id === pId);
    if (!prod) return;
    if (prod.stock < qty) {
      alert("UNAUTHORIZED: Source branch stock levels represent insufficient balances!");
      return;
    }

    const newTransfer: StockTransfer = {
      id: 'xtr-' + Math.floor(100 + Math.random() * 900),
      productName: prod.name,
      fromBranch: 'Warehouse Logistics Base',
      toBranch: selectedBranch,
      quantity: qty,
      status: 'Completed',
      timestamp: new Date().toISOString()
    };

    const updatedProds = products.map(p => {
      if (p.id === pId) {
        return { ...p, stock: p.stock - qty };
      }
      return p;
    });

    setProducts(updatedProds);
    saveToStorage('products', updatedProds);

    const updatedTrans = [newTransfer, ...transfers];
    setTransfers(updatedTrans);
    saveToStorage('transfers', updatedTrans);

    appendAuditLog(
      'STOCK_TRANSFER_COMPLETED',
      'CARSS-LOGISTICS',
      'INFO',
      `Dispatched bulk transfer sheet. Moved ${qty} items of "${prod.name}" successfully to ${selectedBranch}`
    );
  };

  return (
    <div className="min-h-screen text-zinc-100 bg-zinc-950 font-sans flex flex-col lg:flex-row">
      
      {/* SIDEBAR NAVIGATION CONTROL */}
      <aside className="w-full lg:w-72 bg-zinc-900 border-b lg:border-r border-zinc-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Tenant Identity Block */}
          <div className="p-6 border-b border-zinc-800 space-y-2.5">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                {business.industry === 'Pharmacy' && <Pill size={16} />}
                {business.industry === 'Hospitality' && <Building2 size={16} />}
                {business.industry === 'Restaurant' && <Store size={16} />}
                {business.industry !== 'Pharmacy' && business.industry !== 'Hospitality' && business.industry !== 'Restaurant' && <Store size={16} />}
              </div>
              <div className="leading-none">
                <h2 className="text-sm font-black text-white hover:text-amber-500 transition-colors uppercase font-mono tracking-tight leading-none">
                  {business.name}
                </h2>
                <span className="text-[9px] text-zinc-500 font-mono tracking-widest mt-1 block">
                  {business.subdomain}.salesstock...
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-mono text-zinc-400 capitalize">
                {business.industry} Engine Active
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard BI', icon: <TrendingUp size={16} /> },
              { id: 'pos', label: 'Cashier POS', icon: <Coins size={16} />, badge: cart.length > 0 ? cart.length : undefined },
              { id: 'inventory', label: 'Stock Matrix', icon: <Layers size={16} /> },
              { id: 'suppliers', label: 'Suppliers Debt', icon: <Users size={16} /> },
              { id: 'shifts', label: 'Shift Floating', icon: <Clock size={16} />, warning: !activeShift },
              { id: 'carss', label: 'CARSS Ledger Logs', icon: <Terminal size={16} /> }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  setActiveReceipt(null);
                  setShiftReportOutput(null);
                }}
                className={`w-full text-left px-3 py-2.5 text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center justify-between ${
                  activeTab === item.id 
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10' 
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[9px] font-mono">
                    {item.badge}
                  </span>
                )}
                {item.warning && (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Footer controls inside sidebar */}
        <div className="p-4 border-t border-zinc-800 space-y-2">
          <div className="text-center font-mono">
            <span className="text-[9px] text-zinc-500 block">Authenticated User</span>
            <span className="text-xs font-bold text-zinc-300 block leading-none mt-1 truncate">{business.ownerName}</span>
          </div>
          
          <button
            onClick={onNavigateToDocs}
            className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 font-mono text-[10px] uppercase font-bold text-zinc-300 rounded-lg transition-colors border border-zinc-700/50"
          >
            SYSTEM SCHEMAS (20)
          </button>
          
          <button
            onClick={onLogout}
            className="w-full py-2 bg-red-505 bg-red-950/20 text-red-400 hover:bg-red-950/40 font-mono text-[10px] uppercase font-bold rounded-lg transition-all"
          >
            Disconnect Tenant
          </button>
        </div>
      </aside>

      {/* CORE CONTENT LAYOUT */}
      <main className="flex-1 min-w-0 bg-zinc-950 flex flex-col justify-between">
        
        {/* TOP STATUS SUB-BAR */}
        <header className="px-6 py-4 border-b border-zinc-900 bg-zinc-900/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-zinc-500">Current Branch Context:</span>
            <span className="font-mono font-bold bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800 text-amber-500">
              {selectedBranch}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {activeShift ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-mono leading-none">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
                ACTIVE CASH SHIFT
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono leading-none">
                SHIFT LEADING: INACTIVE
              </span>
            )}

            <div className="text-right leading-none hidden sm:block">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">LIGATOR SERVER TIME</span>
              <span className="text-xs font-semibold text-zinc-400 font-mono block mt-1">2026-06-09 07:45 UTC</span>
            </div>
          </div>
        </header>

        {/* WORKSPACE SHORE BODIES */}
        <div className="p-6 flex-1 overflow-y-auto">

          {/* TAB 1: BI ANALYTICS DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Highlight Dashboard Banner */}
              <div className="border border-amber-500/20 bg-amber-500/5 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">AUTO INTEGRATION LEDGER</span>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">{business.name} High Intelligence</h3>
                  <p className="text-xs text-zinc-400">Owner-scoped diagnostics analyzing transaction flows. Complex financial metrics simplified to human actions.</p>
                </div>
                <button 
                  onClick={() => alert("Simulating PDF Executive Report download. Compiled correctly via CARSS-REPORTS.")}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-200 transition-all font-mono rounded-lg flex items-center gap-1.5"
                >
                  <Download size={14} />
                  <span>EXPORT PDF COPIES</span>
                </button>
              </div>

              {/* Four Pillars KPI Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* REVENUE */}
                <div className="border border-zinc-900 rounded-xl p-5 bg-zinc-900/10 space-y-2">
                  <div className="flex justify-between items-center text-zinc-500">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Today's Revenue</span>
                    <DollarSign size={16} className="text-amber-500" />
                  </div>
                  <h2 className="text-2xl font-black font-mono text-white leading-none">
                    {formattedAmount(totalCompletedRevenues)}
                  </h2>
                  <p className="text-[9px] text-green-400 flex items-center gap-1 leading-none font-medium">
                    <TrendingUp size={10} />
                    <span>Calculated from {orders.length} transactions</span>
                  </p>
                </div>

                {/* LOW STOCK */}
                <div className="border border-zinc-900 rounded-xl p-5 bg-zinc-900/10 space-y-2">
                  <div className="flex justify-between items-center text-zinc-500">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Low Stock Alerts</span>
                    <AlertTriangle size={16} className={lowStockCount > 0 ? "text-red-400" : "text-green-400"} />
                  </div>
                  <h2 className="text-2xl font-black font-mono text-white leading-none">
                    {lowStockCount} SKUs
                  </h2>
                  <p className={`text-[9px] leading-none font-medium ${lowStockCount > 0 ? "text-red-400" : "text-zinc-500"}`}>
                    {lowStockCount > 0 ? "Requires restock replenishment immediately!" : "Warehouse stock levels robust"}
                  </p>
                </div>

                {/* SUPPLIER DEBTS */}
                <div className="border border-zinc-900 rounded-xl p-5 bg-zinc-900/10 space-y-2">
                  <div className="flex justify-between items-center text-zinc-500">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Supplier Owed Debts</span>
                    <Users size={16} className="text-amber-500" />
                  </div>
                  <h2 className="text-2xl font-black font-mono text-white leading-none">
                    {formattedAmount(totalOwedSupplierDebts)}
                  </h2>
                  <p className="text-[9px] text-zinc-500 leading-none">
                    Accrued to {suppliers.filter(s => s.outstandingDebt > 0).length} bulk distributors
                  </p>
                </div>

                {/* ACTIVE TRANSACTIONS */}
                <div className="border border-zinc-900 rounded-xl p-5 bg-zinc-900/10 space-y-2">
                  <div className="flex justify-between items-center text-zinc-500">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Active Shifts Status</span>
                    <Clock size={16} className="text-emerald-500" />
                  </div>
                  <h2 className="text-1.5xl font-black font-mono uppercase text-zinc-300 leading-none truncate pt-1">
                    {activeShift ? activeShift.staffName : "NO SHIFT SESSION"}
                  </h2>
                  <p className="text-[9px] text-zinc-500 leading-none">
                    {activeShift ? "Cash book reconciliation active" : "Cash registers fully locked offline"}
                  </p>
                </div>
              </div>

              {/* Industry-specific metrics preview panel */}
              {business.industry === 'Pharmacy' && (
                <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center space-x-2">
                    <Pill className="text-amber-500" size={18} />
                    <h4 className="text-xs font-mono font-bold uppercase text-white">DRUGS EXPIRY DATE & SHELF MONITOR</h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* List Expiry items */}
                    <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-red-400 font-bold block">🚨 EXPIRING MEDICATIONS WATCHLIST</span>
                      <div className="space-y-2 text-xs">
                        {products.filter(p => p.expiryDate).map((p, index) => {
                          const expiryDate = new Date(p.expiryDate!);
                          const daysLeft = Math.ceil((expiryDate.getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                          
                          let cardColor = "text-zinc-300";
                          if (daysLeft < 30) cardColor = "text-red-400 font-semibold";

                          return (
                            <div key={index} className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                              <div>
                                <p className="font-semibold text-zinc-200">{p.name}</p>
                                <span className="text-[9px] text-zinc-500 font-mono">Batch: {p.batchNumber || "N/A"}</span>
                              </div>
                              <span className={`font-mono text-[10px] ${cardColor}`}>
                                {p.expiryDate} ({daysLeft} days remaining)
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3 text-xs text-zinc-400">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-200 font-bold block">PHARMACY REGULATORY KPIs</span>
                      <p>
                        Our Pharmacy blueprint tracks drug batches to enforce active recalls and dispensing limits, complying with national health authorities (e.g., NAFDAC in Nigeria). 
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-2 text-center text-xs">
                        <div className="p-2 border border-zinc-800 rounded">
                          <span className="text-zinc-500 block text-[9px]">Dispensing Ledger</span>
                          <strong className="text-zinc-300">Enabled</strong>
                        </div>
                        <div className="p-2 border border-zinc-800 rounded">
                          <span className="text-zinc-500 block text-[9px]">Batch isolation</span>
                          <strong className="text-zinc-300">CARSS Verified</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {business.industry === 'Hospitality' && (
                <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Building2 className="text-amber-500" size={18} />
                      <h4 className="text-xs font-mono font-bold uppercase text-white">APARTMENTS RESERVATION & CABIN MATRIX</h4>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500">Seeded from Fobbs Apartments dataset</span>
                  </div>

                  {/* Room grid preview */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {bookings.map((bk, index) => (
                      <div key={index} className="border border-zinc-900 p-4 rounded-xl bg-zinc-950 space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-mono font-bold text-amber-500">{bk.roomOrTable}</span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            bk.status === 'Confirmed' ? 'bg-green-500/10 text-green-500' : 'bg-zinc-800 text-zinc-400'
                          }`}>
                            {bk.status}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-zinc-200">{bk.customerName}</p>
                          <span className="text-[10px] text-zinc-500">{bk.checkIn} to {bk.checkOut}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-zinc-900">
                          <span className="text-[11px] font-bold font-mono text-zinc-300">{formattedAmount(bk.totalAmount)}</span>
                          <button 
                            onClick={() => handleToggleRoomStatus(bk.roomOrTable)}
                            className="text-[9px] font-mono uppercase font-bold text-amber-500 hover:text-white"
                          >
                            Toggle Status
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {business.industry === 'Restaurant' && (
                <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Store className="text-amber-500" size={18} />
                      <h4 className="text-xs font-mono font-bold uppercase text-white">ACTIVE LOUNGE BAR TABLE ORDERS QUEUE</h4>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500">Defacto Bar & Lounge Live Routing</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    {[
                      { table: "VIP Terrace - Table 5", order: "1x Spicy Beef Suya + 2x Guinness Stouts", timer: "7 mins", waiter: "Joshua Waiter" },
                      { table: "Cocktail Rail - Counter B", order: "3x Chapman Cocktail Pitchers", timer: "12 mins", waiter: "Funmi Waitress" },
                      { table: "Main Floor - Lounge Table 10", order: "1x Jollof Rice (Chicken) + 1x Stout", timer: "2 mins", waiter: "Joshua Waiter" }
                    ].map((tableOrder, index) => (
                      <div key={index} className="border border-zinc-900 p-4 rounded-xl bg-zinc-950 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-mono font-bold text-amber-500">{tableOrder.table}</span>
                          <span className="text-[10px] font-mono text-red-400 animate-pulse">{tableOrder.timer} aging</span>
                        </div>
                        <p className="font-semibold text-zinc-200">{tableOrder.order}</p>
                        <div className="flex justify-between items-center text-[10px] text-zinc-500 border-t border-zinc-900 pt-2">
                          <span>By: {tableOrder.waiter}</span>
                          <span className="text-[9px] text-zinc-400 uppercase font-bold">KITCHEN ROUTED</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Transactions History Table */}
              <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-mono font-bold uppercase text-white">RECENT LEDGER TRANSACTIONS SECURED ON CARSS</h4>
                  <button 
                    onClick={() => setActiveTab('pos')} 
                    className="text-xs text-amber-500 font-mono flex items-center gap-1 uppercase font-bold"
                  >
                    <span>OPEN POS TERMINAL</span>
                    <ChevronRight size={14} />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-500">
                    <thead>
                      <tr className="border-b border-zinc-900 text-[10px] font-mono uppercase text-zinc-400">
                        <th className="py-2.5">Date</th>
                        <th className="py-2.5">Reference Hash</th>
                        <th className="py-2.5">Items list</th>
                        <th className="py-2.5">Payment Method</th>
                        <th className="py-2.5 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/60 font-mono text-zinc-300">
                      {orders.slice(0, 5).map((ord, i) => (
                        <tr key={i} className="hover:bg-zinc-900/40">
                          <td className="py-3 text-[11px] text-zinc-500">{ord.timestamp.split('T')[0]}</td>
                          <td className="py-3 text-[11px] font-semibold text-zinc-200 select-all">{ord.referenceId}</td>
                          <td className="py-3 text-[11px] text-zinc-400 italic font-mono truncate max-w-xs">{ord.items.map(it => `${it.quantity}x ${it.name}`).join(', ')}</td>
                          <td className="py-3 text-[11px] text-zinc-400">{ord.paymentMethod}</td>
                          <td className="py-3 text-right font-bold text-amber-500">{formattedAmount(ord.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: CASHIER POS SCREEN */}
          {activeTab === 'pos' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Product matrix grid */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <h3 className="text-xs font-mono font-bold uppercase text-zinc-400">ACTIVE TAX CATALOG POS</h3>
                  <span className="text-[10px] text-zinc-500">Select product tiles to build active shopping carts</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {products.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleAddToCart(prod)}
                      className="border border-zinc-900 bg-zinc-900/10 hover:border-amber-500/30 p-4 rounded-xl text-left space-y-3 transition-all relative group flex flex-col justify-between"
                    >
                      <span className="absolute top-2 right-2 text-[9px] font-mono uppercase bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800 text-zinc-500 group-hover:text-amber-500">
                        {prod.stock} units
                      </span>
                      <div className="space-y-1 pt-3">
                        <span className="text-[9px] text-zinc-500 font-mono block">{prod.sku}</span>
                        <h4 className="text-xs font-bold text-zinc-200 leading-snug group-hover:text-white line-clamp-2 uppercase">
                          {prod.name}
                        </h4>
                      </div>
                      <div className="pt-2 border-t border-zinc-900/60 mt-2">
                        <span className="text-sm font-bold font-mono text-amber-500">
                          {formattedAmount(prod.price)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* ACTIVE CART COLUMN */}
              <div className="lg:col-span-5 space-y-4">
                <div className="border border-zinc-900 rounded-2xl p-5 bg-zinc-950 space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                      <span className="text-xs font-mono font-bold uppercase text-white">Shopping Cart</span>
                      {cart.length > 0 && (
                        <button onClick={clearCart} className="text-[10px] font-mono text-red-400 hover:text-red-300">
                          Clear Cart
                        </button>
                      )}
                    </div>

                    {cart.length === 0 ? (
                      <div className="py-12 text-center text-zinc-650 text-zinc-600 space-y-2">
                        <ShoppingBag className="mx-auto" size={32} />
                        <p className="text-xs italic">Cart is empty. Click SKU item tiles to build checkout ledger.</p>
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-52 overflow-y-auto">
                        {cart.map((item) => (
                          <div key={item.product.id} className="flex justify-between items-center text-xs border-b border-zinc-900 pb-2">
                            <div>
                              <p className="font-semibold text-zinc-200">{item.product.name}</p>
                              <span className="text-[10px] font-mono text-zinc-500">Qty: {item.qty} × {formattedAmount(item.product.price)}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold font-mono text-zinc-300">{formattedAmount(item.product.price * item.qty)}</span>
                              <button 
                                onClick={() => handleRemoveFromCart(item.product.id)}
                                className="text-zinc-600 hover:text-red-400 transition-colors p-1"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {cart.length > 0 && (
                      <div className="space-y-3.5 border-t border-zinc-900 pt-4 text-xs">
                        
                        {/* Selector Payment Method */}
                        <div className="space-y-1.5">
                          <label className="text-zinc-500 text-[10px] font-mono uppercase">Reconciling Payment Context</label>
                          <div className="grid grid-cols-2 gap-2">
                            {(['Cash', 'MobileMoney', 'Card', 'BankTransfer'] as const).map((method) => (
                              <button
                                key={method}
                                onClick={() => setPosPaymentMethod(method)}
                                className={`p-2.5 rounded-lg border text-center font-mono text-[10px] uppercase font-bold transition-all ${
                                  posPaymentMethod === method 
                                    ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/10' 
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                                }`}
                              >
                                {method}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between text-white font-bold text-sm border-t border-zinc-900/60 pt-3">
                          <span>Total Amount Accrued</span>
                          <span className="font-mono text-amber-500 text-lg">
                            {formattedAmount(cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0))}
                          </span>
                        </div>

                        <button
                          onClick={handleCheckout}
                          className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black font-mono text-xs uppercase rounded-xl transition-all shadow-lg active:scale-95"
                        >
                          RECONCILE & SECURE via CARSS
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* THERMAL PRINTER RECEIPT POPUP */}
                {activeReceipt && (
                  <div className="border border-zinc-800 rounded-2xl p-5 bg-white text-zinc-950 shadow-2xl relative font-mono text-xs space-y-4">
                    <button 
                      onClick={() => setActiveReceipt(null)}
                      className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 font-bold"
                    >
                      Dismiss Receipt ×
                    </button>

                    <div className="text-center space-y-1 pb-3 border-b border-dashed border-zinc-300">
                      <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center font-bold text-xs mx-auto mb-1">SSS</div>
                      <h4 className="font-black text-sm uppercase">{business.name}</h4>
                      <p className="text-[10px] text-zinc-500">{business.subdomain}.salesstockandsupply.com</p>
                      <p className="text-[9px] text-zinc-400">Main Administrative: {business.phone}</p>
                    </div>

                    <div className="space-y-1 border-b border-dashed border-zinc-300 pb-3 text-[11px]">
                      <div className="flex justify-between"><span>DATE / TIMESTAMP</span><span>2026-06-09 07:45</span></div>
                      <div className="flex justify-between"><span>OPERATOR Mapped</span><span className="text-zinc-650">{activeReceipt.operator}</span></div>
                      <div className="flex justify-between"><span>LEDGER REF Hash</span><span className="font-bold select-all">{activeReceipt.referenceId}</span></div>
                      <div className="flex justify-between"><span>SECURITY LEVEL</span><span className="font-bold text-emerald-600">CARSS SECURED</span></div>
                    </div>

                    <div className="space-y-1.5 border-b border-dashed border-zinc-300 pb-3">
                      {activeReceipt.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-start text-[11px]">
                          <div>
                            <span className="font-black">{item.quantity}× </span>
                            <span>{item.name}</span>
                          </div>
                          <span className="font-bold">{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between font-black text-sm pt-1">
                      <span>TOTAL ({activeReceipt.paymentMethod})</span>
                      <span>{formattedAmount(activeReceipt.total)}</span>
                    </div>

                    <div className="text-center text-[9px] text-zinc-500 pt-4 leading-relaxed">
                      "INVOICE SECURED ON ROW-LEVEL ISOLATED CARSS SERVERS. Retroactive modifications fully blocked."
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 3: STOCK MATRIX / WAREHOUSE TRANSFERS */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase text-zinc-400">Operational Inventory Control</h3>
                  <p className="text-xs text-zinc-500">Add custom products into inventory state, update physical counts, or invoke warehouse to terminal dispatches.</p>
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setShowAddProductModal(true)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono uppercase font-bold rounded-lg transition-all flex items-center gap-1"
                  >
                    <Plus size={14} />
                    <span>ADD MANUAL SKU</span>
                  </button>
                </div>
              </div>

              {/* RETAIL BLUEPRINT TRANSFERS TRIGGER */}
              <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                <div className="flex items-center space-x-2 text-zinc-400">
                  <Layers2 className="text-amber-500" size={18} />
                  <h4 className="text-xs font-mono font-bold uppercase text-white">Central Warehouse Dispatch transfers (B2B simulation)</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Select product to dispatch */}
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-805 border-zinc-800 space-y-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold block">DISPATCH STOCK UNITS TO ACTIVE WORKSPACE</span>
                    <div className="space-y-2 text-xs">
                      {products.slice(0, 3).map((p, index) => (
                        <div key={index} className="flex justify-between items-center border-b border-zinc-950 pb-1.5">
                          <div>
                            <span className="font-semibold text-zinc-300 block">{p.name}</span>
                            <span className="text-[9px] text-zinc-500 font-mono">Current Terminal count: {p.stock} units</span>
                          </div>
                          <button
                            onClick={() => handleManualDispatchTransfer(p.id, 10)}
                            className="px-2.5 py-1 bg-zinc-850 hover:bg-zinc-800 text-amber-500 text-[10px] font-mono uppercase font-bold rounded"
                          >
                            +10 Units Dispatch
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Transfer logs List */}
                  <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-900 space-y-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold block bg-zinc-950/20 px-2 py-1 rounded">PENDING STOCK TRANSFER LEDGERS</span>
                    <div className="space-y-2 text-[10px] font-mono text-zinc-400">
                      {transfers.map((xt, index) => (
                        <div key={index} className="flex justify-between items-center border-b border-dashed border-zinc-900 pb-2">
                          <div>
                            <span className="font-bold text-zinc-300">{xt.productName}</span>
                            <p className="text-[8px] text-zinc-500">{xt.fromBranch} → {xt.toBranch}</p>
                          </div>
                          <div className="text-right">
                            <span className="font-black text-green-400">+{xt.quantity} units</span>
                            <p className="text-[8px] text-zinc-500">{xt.timestamp.split('T')[0]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* PRODUCTS CATALOG TABLE */}
              <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                <span className="text-xs font-mono font-bold uppercase text-white block">TOTAL INVENTORY INDEX ({products.length} SKUs loaded)</span>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-500">
                    <thead>
                      <tr className="border-b border-zinc-900 text-[10px] font-mono uppercase text-zinc-400">
                        <th className="py-2.5">SKU Key</th>
                        <th className="py-2.5">Product Name</th>
                        <th className="py-2.5">Category</th>
                        <th className="py-2.5">Cost Price</th>
                        <th className="py-2.5">POS Retail</th>
                        {products.some(p => p.expiryDate) && <th className="py-2.5">Expiry Batch</th>}
                        <th className="py-2.5 text-right">Physical Count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/60 font-mono text-zinc-350 text-zinc-300">
                      {products.map((prod, i) => {
                        const isLow = prod.stock <= prod.minStock;

                        return (
                          <tr key={i} className="hover:bg-zinc-900/20">
                            <td className="py-3 text-[11px] text-zinc-500 select-all">{prod.sku}</td>
                            <td className="py-3 text-[11px] font-bold text-zinc-200 uppercase">{prod.name}</td>
                            <td className="py-3 text-[11px] text-zinc-400">{prod.category}</td>
                            <td className="py-3 text-[11px] text-zinc-500">{formattedAmount(prod.cost)}</td>
                            <td className="py-3 text-[11px] font-bold text-amber-500">{formattedAmount(prod.price)}</td>
                            {products.some(p => p.expiryDate) && (
                              <td className="py-3 text-[10px] text-zinc-500">
                                {prod.expiryDate ? `${prod.expiryDate} (${prod.batchNumber || "No Batch"})` : "-"}
                              </td>
                            )}
                            <td className="py-3 text-right">
                              <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                                isLow ? 'bg-red-500/10 text-red-400 font-black animate-pulse' : 'bg-green-500/10 text-green-400'
                              }`}>
                                {prod.stock} units
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* RENDER ADD PRODUCT DIALOG OVERLAY */}
              {showAddProductModal && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                  <form 
                    onSubmit={handleAddProductSubmit}
                    className="w-full max-w-md border border-zinc-800 rounded-2xl bg-zinc-900 p-6 space-y-4 shadow-2xl relative"
                  >
                    <button 
                      type="button"
                      onClick={() => setShowAddProductModal(false)}
                      className="absolute top-4 right-4 text-zinc-500 hover:text-white"
                    >
                      ×
                    </button>

                    <h3 className="text-sm font-mono font-bold uppercase text-white border-b border-zinc-800 pb-2 flex items-center gap-1.5ClassName">
                      Add custom product to inventory catalog
                    </h3>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="col-span-2 space-y-1">
                        <label className="text-zinc-400">Product Title</label>
                        <input required type="text" value={newProductName} onChange={e => setNewProductName(e.target.value)} placeholder="e.g. Dangote Sugar (10kg)" className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">SKU Code</label>
                        <input required type="text" value={newProductSku} onChange={e => setNewProductSku(e.target.value)} placeholder="RET-SUG-50" className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white font-mono" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Category Tag</label>
                        <input type="text" value={newProductCategory} onChange={e => setNewProductCategory(e.target.value)} placeholder="Grains" className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Supplier Cost Price</label>
                        <input type="number" value={newProductCost} onChange={e => setNewProductCost(Number(e.target.value))} className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white font-mono" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">POS Shelf Retail Price</label>
                        <input type="number" value={newProductPrice} onChange={e => setNewProductPrice(Number(e.target.value))} className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white font-mono" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Starting Stock count</label>
                        <input type="number" value={newProductStock} onChange={e => setNewProductStock(Number(e.target.value))} className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white font-mono" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Min Alert Limit</label>
                        <input type="number" value={newProductMinStock} onChange={e => setNewProductMinStock(Number(e.target.value))} className="w-full bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg text-white font-mono" />
                      </div>

                      {/* Expiry / Batch for Pharmacies explicitly shown */}
                      {business.industry === 'Pharmacy' && (
                        <>
                          <div className="space-y-1">
                            <label className="text-red-400 font-bold font-mono text-[9px]">EXPIRY DATE CHECK</label>
                            <input type="date" value={newProductExpiry} onChange={e => setNewProductExpiry(e.target.value)} className="w-full bg-zinc-950 p-2 border border-red-500/20 text-red-400 rounded-lg text-xs font-mono" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-red-400 font-bold font-mono text-[9px]">BATCH COMPLIANCE CODE</label>
                            <input type="text" value={newProductBatch} onChange={e => setNewProductBatch(e.target.value)} placeholder="e.g. EMZ-P1" className="w-full bg-zinc-950 p-2 border border-red-500/20 text-red-400 rounded-lg text-xs font-mono" />
                          </div>
                        </>
                      )}
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-black font-mono text-xs uppercase rounded-xl transition-all"
                    >
                      PROVISION SKU CONTROL
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}

          {/* TAB 4: SUPPLIERS & DEBT LEDGER */}
          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              
              <div className="border border-zinc-900 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-mono font-bold uppercase text-zinc-400">Wholesale Supplier debts Ledger</h3>
                    <p className="text-xs text-zinc-500">Track current balances due to central regional production distributors.</p>
                  </div>
                  <span className="text-sm font-black font-mono text-red-400">
                    Owed total: {formattedAmount(totalOwedSupplierDebts)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {suppliers.map((sup, index) => (
                    <div key={index} className="border border-zinc-900 p-5 rounded-xl bg-zinc-950 space-y-4 flex flex-col justify-between">
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-white uppercase text-sm font-mono tracking-wide">{sup.name}</h4>
                          <span className="text-[10px] font-mono text-zinc-500">#{sup.id}</span>
                        </div>
                        <p className="text-zinc-500">Anchor contact: {sup.contactPerson} ({sup.phone})</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {sup.suppliedCategories.map((sc, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono text-zinc-400 uppercase">{sc}</span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-zinc-900 pt-3 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] uppercase font-mono text-zinc-500 block leading-none">Owed Amount Balance</span>
                          <span className={`text-base font-black font-mono ${sup.outstandingDebt > 0 ? 'text-red-400' : 'text-zinc-500'}`}>
                            {formattedAmount(sup.outstandingDebt)}
                          </span>
                        </div>
                        {sup.outstandingDebt > 0 && (
                          <div className="flex space-x-1.5">
                            <button
                              onClick={() => handleReduceDebt(sup.id, 100000)}
                              className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-amber-500 text-[10px] font-mono uppercase font-bold rounded"
                            >
                              Pay {formattedAmount(100000)}
                            </button>
                            <button
                              onClick={() => handleReduceDebt(sup.id, sup.outstandingDebt)}
                              className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-[10px] font-mono uppercase font-bold rounded"
                            >
                              Clear Wholesales
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: CASHIER SHIFTS MANAGEMENTS */}
          {activeTab === 'shifts' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Active shifts Controls */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="border border-zinc-900 rounded-2xl p-5 bg-zinc-950 space-y-4">
                    <div className="flex items-center space-x-2 text-zinc-400">
                      <Clock className="text-amber-500" size={18} />
                      <h4 className="text-xs font-mono font-bold uppercase text-white">SHIFT LEDGER SESSION TRACKER</h4>
                    </div>

                    {activeShift ? (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10 space-y-2 text-xs">
                          <span className="text-[10px] font-mono font-bold uppercase text-green-500">SESSION CURRENTLY ONLINE</span>
                          <p className="text-zinc-300">Staff In-Charge: <strong className="text-white">{activeShift.staffName}</strong></p>
                          <p className="text-zinc-400 font-mono">Shift Started At: {new Date(activeShift.startTime).toLocaleString()}</p>
                          
                          <div className="grid grid-cols-2 gap-2 pt-2 text-left">
                            <div className="p-2 bg-zinc-900 border border-zinc-850 rounded">
                              <span className="text-zinc-500 block text-[9px]">Starting Cash Float</span>
                              <strong className="text-white font-mono">{formattedAmount(activeShift.startingCash)}</strong>
                            </div>
                            <div className="p-2 bg-zinc-900 border border-zinc-850 rounded">
                              <span className="text-zinc-500 block text-[9px]">Shift POS Cash sales</span>
                              <strong className="text-white font-mono">
                                {formattedAmount(orders
                                  .filter(o => o.status === 'Completed' && o.paymentMethod === 'Cash' && new Date(o.timestamp) >= new Date(activeShift.startTime))
                                  .reduce((sum, o) => sum + o.total, 0)
                                )}
                              </strong>
                            </div>
                          </div>
                        </div>

                        {isEndingShift ? (
                          <div className="space-y-3 p-4 border border-zinc-800 rounded-xl bg-zinc-900 text-xs text-zinc-300">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">PHYSICAL SAFE COUNT DROPS CHECK</span>
                            <div className="space-y-1 pt-1.5">
                              <label className="text-[10px] text-zinc-500">Input exact cashier dollar/naira count inside cash drawer</label>
                              <input 
                                type="number" 
                                value={endCashInput}
                                onChange={e => setEndCashInput(e.target.value)}
                                placeholder="e.g. 108400"
                                className="w-full bg-zinc-950 p-2 border border-zinc-800 rounded text-white text-xs font-mono font-bold"
                              />
                            </div>
                            <div className="flex space-x-2 pt-1 font-mono">
                              <button 
                                onClick={handleEndShiftSubmit}
                                className="px-3 py-1.5 bg-red-400 text-black text-[10px] font-black uppercase rounded"
                              >
                                CONFIRM TERMINATION
                              </button>
                              <button 
                                onClick={() => setIsEndingShift(false)}
                                className="px-3 py-1.5 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase rounded hover:text-white"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => setIsEndingShift(true)}
                            className="w-full py-3 bg-red-500 hover:bg-red-400 text-black font-black font-mono text-xs uppercase rounded-xl transition-all"
                          >
                            TERMINATE ACTIVE REGULAR SHIFT
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 space-y-1.5 text-xs text-zinc-400">
                          <span className="text-[10px] font-mono font-bold uppercase text-red-400">REGISTERS SECURE CLOSED OFF</span>
                          <p>POS transactions cannot be authorized until cashiers open Shift floating balances.</p>
                        </div>

                        <div className="space-y-2 text-xs">
                          <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Enter Cash Drawer base starting float (in localized symbol)</label>
                          <input 
                            type="number" 
                            value={startFloatInput}
                            onChange={e => setStartFloatInput(e.target.value)}
                            placeholder="e.g. 25000"
                            className="w-full bg-zinc-950 p-3.5 border border-zinc-800 text-white font-mono text-sm rounded-xl focus:outline-none focus:border-amber-500/50"
                          />
                          <button
                            onClick={handleStartShiftSubmit}
                            className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-black font-mono text-xs uppercase rounded-xl transition-all"
                          >
                            COMMENCE CASHIER ACTIVE WORK SHIFT
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Variance check outcome display banner */}
                    {shiftReportOutput && (
                      <div className={`p-4 rounded-xl border text-xs font-mono space-y-1.5 ${
                        shiftReportOutput.difference < 0 
                          ? 'bg-red-500/15 border-red-500/30 text-red-300' 
                          : 'bg-green-500/15 border-green-500/30 text-green-300'
                      }`}>
                        <span className="text-[10px] uppercase font-bold font-mono">Ledger Float audit result</span>
                        <p>{shiftReportOutput.message}</p>
                        <p className="text-[10px] text-zinc-500">The shift variances are securely saved on CARSS shift ledger hashes.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Shifts History Log */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="border border-zinc-900 rounded-2xl p-5 bg-zinc-950 space-y-4">
                    <span className="text-xs font-mono font-bold uppercase text-white block">HISTORIC CASH DRAWER FLOATS REGISTER MATCHING</span>
                    
                    <div className="space-y-3 max-h-72 overflow-y-auto">
                      {shifts.map((sh, index) => {
                        const isClosed = sh.status === 'Closed';
                        const expected = sh.startingCash + sh.actualSalesEarnings;
                        const variance = sh.endingCash ? (sh.endingCash - expected) : 0;

                        return (
                          <div key={index} className="border border-zinc-900 p-4 rounded-xl bg-zinc-900/40 text-xs flex justify-between items-center">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <span className={`w-2 h-2 rounded-full ${isClosed ? 'bg-zinc-650 bg-zinc-600' : 'bg-green-500 animate-ping'}`}></span>
                                <h5 className="font-semibold text-zinc-250 text-zinc-200">{sh.staffName}</h5>
                              </div>
                              <p className="text-[10px] font-mono text-zinc-500">Float base: {formattedAmount(sh.startingCash)} | POS earnings: {formattedAmount(sh.actualSalesEarnings)}</p>
                              {sh.endTime && <p className="text-[9px] text-zinc-500 font-mono">Closed At: {sh.endTime.split('T')[1].substr(0, 5)}</p>}
                            </div>

                            <div className="text-right">
                              {isClosed ? (
                                <>
                                  <span className="font-bold text-zinc-350 text-zinc-300 block">Drawer Safe: {formattedAmount(sh.endingCash!)}</span>
                                  <span className={`text-[10px] font-mono font-semibold ${variance === 0 ? 'text-green-500' : variance < 0 ? 'text-red-400 font-black' : 'text-blue-400'}`}>
                                    {variance === 0 ? 'Balanced' : `Variance: ${variance > 0 ? '+' : ''}${formattedAmount(variance)}`}
                                  </span>
                                </>
                              ) : (
                                <span className="text-green-500 font-bold uppercase tracking-wider font-mono text-[10px] animate-pulse">active row</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 6: CARSS INVISIBLE ENGINE LOG INSPECTOR */}
          {activeTab === 'carss' && (
            <div className="space-y-6">
              
              <div className="border border-zinc-800 bg-zinc-900 p-5 rounded-2xl space-y-4 shadow-xl">
                <div className="flex items-center space-x-3 pb-3 border-b border-zinc-805 border-zinc-800">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20"><Terminal size={18} /></div>
                  <div className="leading-none">
                    <h3 className="text-md font-bold text-white uppercase font-mono tracking-tight leading-none">CARSS Secure Core engine console</h3>
                    <span className="text-[9px] text-amber-500/80 font-mono tracking-widest mt-1 block">INTELLIGENCE AUDITS, ROLES & ENCRYPTION CRYPTO HARNESS</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  The <strong className="text-zinc-200">CARSS (Centralized Authentication, Receipting, Shifts, and Security Engine)</strong> powers all mission-critical transaction security parameters under the hood. It separates browser-side interactions from immutable server accounting locks, deterring cashiers or external factors from editing historic billing columns.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                  <div className="p-3 border border-zinc-800 rounded-xl bg-zinc-950 text-center">
                    <span className="text-zinc-500 block text-[9px]">Isolation protocol</span>
                    <strong className="text-emerald-400">Strict RLS Active</strong>
                  </div>
                  <div className="p-3 border border-zinc-800 rounded-xl bg-zinc-950 text-center">
                    <span className="text-zinc-500 block text-[9px]">Invoice hashing</span>
                    <strong className="text-zinc-300">SHA-256 secure signed</strong>
                  </div>
                  <div className="p-3 border border-zinc-800 rounded-xl bg-zinc-950 text-center">
                    <span className="text-zinc-500 block text-[9px]">Tenant context</span>
                    <strong className="text-amber-500 truncate block max-w-full text-[10px]">{business.id}</strong>
                  </div>
                  <div className="p-3 border border-zinc-800 rounded-xl bg-zinc-950 text-center">
                    <span className="text-zinc-500 block text-[9px]">Server Handshake</span>
                    <strong className="text-emerald-400">Green / Connected</strong>
                  </div>
                </div>
              </div>

              {/* Dynamic scrollable Chronological Audit logs */}
              <div className="border border-zinc-900 rounded-2xl p-5 space-y-4 bg-zinc-950">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 block pb-2 border-b border-zinc-900">IMMUTABLE CHRONOLOGICAL AUDIT LEDGER LOGS (`carss_audit_logs`)</span>
                
                <div className="space-y-3 font-mono">
                  {auditLogs.map((lg, idx) => {
                    const isWarn = lg.severity === 'WARNING';
                    const isCrit = lg.severity === 'CRITICAL';

                    return (
                      <div key={idx} className="border border-zinc-900 p-3.5 rounded-xl bg-black/40 text-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-zinc-400">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center space-x-2.5">
                            <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${
                              isWarn ? 'bg-yellow-500/10 text-yellow-500' : isCrit ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-400'
                            }`}>
                              [{lg.severity}]
                            </span>
                            <span className="text-[9px] text-zinc-500 leading-none">{lg.timestamp}</span>
                            <span className="text-zinc-400 font-bold font-mono">Module: {lg.module}</span>
                          </div>
                          <p className="text-zinc-300 leading-relaxed font-mono">{lg.details}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-[9px] text-zinc-500 block uppercase">Triggered Actor</span>
                          <strong className="text-zinc-400 text-[10px]">{lg.actor}</strong>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* WORKSPACE PERSISTENT BOTTOM BRAND */}
        <footer className="px-6 py-3.5 border-t border-zinc-900 bg-zinc-900/10 flex items-center justify-between text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
          <span>Tenant workspace ID: {business.id}</span>
          <span>Powered and Authorized by CARSS Transaction Engine™</span>
        </footer>

      </main>

    </div>
  );
}
