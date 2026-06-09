import React, { useState } from 'react';
import { 
  Building2, 
  ChevronRight, 
  MapPin, 
  Store, 
  Pill, 
  Layers, 
  Coins, 
  Coffee, 
  ShoppingBag, 
  Activity, 
  LineChart, 
  Sparkles, 
  ArrowRight,
  Shield,
  Clock,
  CheckCircle2,
  Users,
  Smartphone,
  BookOpen,
  Menu,
  X,
  MessageSquare
} from 'lucide-react';
import { IndustryBlueprint } from '../types';

interface PublicWebsiteProps {
  onCreateBusinessTrigger: (industry?: IndustryBlueprint) => void;
  onNavigateToDocs: () => void;
  onNavigateToLogin: () => void;
}

export default function PublicWebsite({ 
  onCreateBusinessTrigger, 
  onNavigateToDocs,
  onNavigateToLogin
}: PublicWebsiteProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'pricing' | 'features' | 'industries' | 'cases' | 'contact'>('home');
  const [currency, setCurrency] = useState<'NGN' | 'KES' | 'USD'>('NGN');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dynamic localization prices
  const plans = {
    starter: { NGN: '₦15,000', KES: 'KSsh 1,500', USD: '$12' },
    growth: { NGN: '₦40,000', KES: 'KSh 4,000', USD: '$32' }
  };

  const caseStudiesList = [
    {
      name: 'Fobbs Apartments',
      industry: 'Hospitality',
      location: 'Kigali, Rwanda / Lagos, Nigeria',
      problem: 'Faced 40% room vacancy rates and extreme double-booking spreadsheet errors on OTA allocations.',
      solution: 'Deployed SS&S Hospitality Blueprint tracking real-time booking status, automated linen supply orders, and central guest ledger.',
      results: 'Vacancy plummeted below 10% within 45 days. Eliminated double-bookings altogether.',
      image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Defacto Lounge & Bar',
      industry: 'Hospitality & Restaurant',
      location: 'Victoria Island, Lagos',
      problem: 'Leakage on alcohol stock. Cashiers bypassed traditional registers to supply unauthorized tables under-the-table.',
      solution: 'Automated QR-based order routing with direct table-bound checkout verification powered by the CARSS shift audit system.',
      results: 'Revenue increased by 31% due to leakages elimination. Kitchen order routing dropped prep times by 8 mins.',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Loyalty & Onboarding Retails',
      industry: 'Supermarket & Distribution',
      location: 'Accra, Ghana',
      problem: 'Supermarkets failing to retain recurring neighborhood customers to rising foreign chains.',
      solution: 'Integrated the SMS Loyalty & dynamic rewards program notifying customers of instant credit balances right on WhatsApp.',
      results: 'Customer return-rate grew by 45%. Average cart size increased from ₵120 to ₵180.',
      image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const renderNavItems = () => {
    const items: { id: typeof activeTab; label: string }[] = [
      { id: 'home', label: 'Home' },
      { id: 'features', label: 'Features' },
      { id: 'industries', label: 'Industries' },
      { id: 'cases', label: 'Case Studies' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'about', label: 'About Us' },
      { id: 'contact', label: 'Contact' }
    ];

    return items.map((item) => (
      <button
        key={item.id}
        onClick={() => {
          setActiveTab(item.id);
          setMobileMenuOpen(false);
          window.scrollTo(0,0);
        }}
        className={`px-4 py-2 text-sm font-medium transition-all rounded-md ${
          activeTab === item.id 
            ? 'text-amber-500 bg-zinc-900 border-b border-amber-500/50' 
            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
        }`}
      >
        {item.label}
      </button>
    ));
  };

  return (
    <div className="min-h-screen text-zinc-100 bg-zinc-950 font-sans selection:bg-amber-500/30 selection:text-white">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40"></div>

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 border-b bg-zinc-950/90 backdrop-blur-md border-zinc-800/80">
        <div className="flex items-center justify-between px-4 py-3 mx-auto max-w-7xl">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-amber-600 to-amber-700 shadow-md shadow-amber-900/40">
              <span className="font-mono text-xl font-black text-black tracking-tighter">SSS</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">SALES STOCK & SUPPLY</h1>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-500/80 leading-none block mt-1">Run Your Business. Not Spreadsheets.</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {renderNavItems()}
          </nav>

          {/* Nav CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <button 
              onClick={onNavigateToLogin}
              className="px-4 py-2 text-xs font-semibold hover:text-white text-zinc-400 transition-colors"
            >
              Log In
            </button>
            <button 
              onClick={() => onCreateBusinessTrigger()}
              className="px-4 py-2 text-xs font-semibold text-black bg-amber-500 rounded-lg hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-mono shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-95"
            >
              CREATE BUSINESS
            </button>
            <button 
              onClick={onNavigateToDocs}
              className="px-3 py-1.5 text-[11px] font-semibold text-zinc-300 border border-zinc-700 rounded-md hover:bg-zinc-900 transition-colors font-mono"
            >
              ENG SPEC (20)
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-400 hover:text-zinc-200 lg:hidden focus:outline-none"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="px-4 py-3 border-t lg:hidden bg-zinc-950 border-zinc-800">
            <div className="flex flex-col space-y-2">
              {renderNavItems()}
              <hr className="my-2 border-zinc-800" />
              <div className="flex flex-col space-y-2 pt-1">
                <button 
                  onClick={() => { setMobileMenuOpen(false); onNavigateToLogin(); }}
                  className="w-full text-left py-2 px-4 text-sm text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 rounded-md"
                >
                  Log In
                </button>
                <button 
                  onClick={() => { setMobileMenuOpen(false); onCreateBusinessTrigger(); }}
                  className="w-full py-2.5 px-4 text-center text-sm font-semibold text-black bg-amber-500 rounded-lg hover:bg-amber-400 transition-all font-mono"
                >
                  CREATE BUSINESS
                </button>
                <button 
                  onClick={() => { setMobileMenuOpen(false); onNavigateToDocs(); }}
                  className="w-full py-2 px-4 text-center text-xs text-zinc-300 border border-zinc-800 hover:border-zinc-700 rounded-md bg-zinc-900"
                >
                  ENGINEERING SPECIFICATIONS
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ACTIVE SCREEN RENDERING */}

      {/* 1. HOME SCREEN */}
      {activeTab === 'home' && (
        <main className="pb-24">
          {/* HERO SECTION */}
          <section className="relative overflow-hidden py-20 lg:py-28 lg:text-left text-center">
            <div className="px-4 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-500 text-xs font-semibold leading-none mx-auto lg:mx-0">
                  <Sparkles size={14} />
                  <span>Africa-First Business Operating Platform</span>
                </div>
                
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                  Run Your Entire Business <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600">
                    From One Place.
                  </span>
                </h2>
                
                <p className="text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0">
                  Sales, Inventory, Staff, Customers, Outstanding Debts, and Reports. 
                  Optimized for fast offline checkout & tailored for African commerce.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <button 
                    onClick={() => onCreateBusinessTrigger()}
                    className="w-full sm:w-auto px-8 py-4 font-bold text-center text-black bg-amber-500 rounded-xl hover:bg-amber-400 hover:scale-[1.02] active:scale-95 transition-all font-mono tracking-tight flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20"
                  >
                    <span>CREATE BUSINESS</span>
                    <ArrowRight size={18} />
                  </button>
                  <button 
                    onClick={() => setActiveTab('industries')}
                    className="w-full sm:w-auto px-8 py-4 font-bold text-center text-zinc-300 border border-zinc-700 rounded-xl hover:bg-zinc-900 hover:text-white transition-all font-mono text-sm"
                  >
                    EXPLORE BLUEPRINTS
                  </button>
                </div>

                {/* Micro KPIs */}
                <div className="grid grid-cols-3 gap-4 pt-10 text-left border-t border-zinc-900/80 max-w-lg mx-auto lg:mx-0">
                  <div>
                    <span className="text-2xl font-mono font-black text-amber-500">10 Sec</span>
                    <p className="text-xs text-zinc-500 uppercase font-semibold mt-1">Provisioning</p>
                  </div>
                  <div>
                    <span className="text-2xl font-mono font-black text-white">0%</span>
                    <p className="text-xs text-zinc-500 uppercase font-semibold mt-1">Manual Drudgery</p>
                  </div>
                  <div>
                    <span className="text-2xl font-mono font-black text-white">100%</span>
                    <p className="text-xs text-zinc-500 uppercase font-semibold mt-1">Tenant Isolation</p>
                  </div>
                </div>
              </div>

              {/* HERO VISUAL (Afro-Centric Business Mockup Grid) */}
              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-amber-500/5 to-transparent rounded-3xl filter blur-xl"></div>
                
                {/* Visual Bento Plate */}
                <div className="relative border border-zinc-800/80 rounded-2xl bg-zinc-900/40 p-5 space-y-4 shadow-2xl backdrop-blur-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">LIVE ACTIVE TENANT FLOW</span>
                  </div>

                  {/* Flow Simulation Box */}
                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-900 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-zinc-400">SALES RECORD</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-green-500/15 text-green-500 font-mono">OK / CARSS SECURED</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-zinc-200">Defacto Bar & Lounge</p>
                      <p className="text-xs text-zinc-500">2x Jollof Rice + 1x Chapman Cocktail</p>
                    </div>
                    <div className="flex justify-between items-end border-t border-zinc-900 pt-2">
                      <div>
                        <p className="text-[10px] text-zinc-500 uppercase">Payment Method</p>
                        <span className="text-xs font-semibold text-zinc-300">Mobile Money</span>
                      </div>
                      <span className="text-lg font-mono font-bold text-amber-500">₦14,000</span>
                    </div>
                  </div>

                  {/* Stock Indicator Block */}
                  <div className="grid grid-cols-2 gap-3 pb-2 text-left">
                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 space-y-1">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono">Stock Level</p>
                      <h4 className="text-sm font-bold text-amber-500">Auto-Reconciled</h4>
                      <p className="text-[9px] text-zinc-400">-3 units from Warehouse</p>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/10 space-y-1">
                      <p className="text-[10px] text-zinc-500 uppercase font-mono">SUPPLY ALERT</p>
                      <h4 className="text-sm font-bold text-zinc-300">Low Stock Trigger</h4>
                      <p className="text-[9px] text-zinc-400">Low Warning on Milk Sacks</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-[10px] text-zinc-500 italic">"Runs perfectly on budget Android devices & slow networks."</p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* TRIPLE ENGINE SECURED WORKFLOW CARDS */}
          <section className="py-16 border-y border-zinc-900/80 bg-zinc-900/10">
            <div className="px-4 mx-auto max-w-7xl">
              <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
                <h3 className="text-xs uppercase font-mono tracking-[0.2em] text-amber-500 font-bold">The Three Golden Steps</h3>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-white">Sales, Stock and Supply. Zero Gaps.</h4>
                <p className="text-sm text-zinc-400">We replace complex accounting terminology with literal physical steps so staff requires zero technical training.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* SALES */}
                <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950 space-y-4 hover:border-amber-500/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <Coins size={24} />
                  </div>
                  <h5 className="text-lg font-bold text-white font-mono">1. SALES</h5>
                  <p className="text-sm text-zinc-400">
                    Instantly clear transactions in our lightweight POS ledger. Reconcile cash, card, mobile money, and transfers securely while recording cashier shifts.
                  </p>
                </div>

                {/* STOCK */}
                <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950 space-y-4 hover:border-amber-500/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <Layers size={24} />
                  </div>
                  <h5 className="text-lg font-bold text-white font-mono">2. STOCK</h5>
                  <p className="text-sm text-zinc-400">
                    Auto-deduct items on checkout. Manage branch-to-branch stock transfers, view expiry warnings, identify low stock immediately, and curb internal staff theft.
                  </p>
                </div>

                {/* SUPPLY */}
                <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950 space-y-4 hover:border-amber-500/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <Store size={24} />
                  </div>
                  <h5 className="text-lg font-bold text-white font-mono">3. SUPPLY</h5>
                  <p className="text-sm text-zinc-400">
                    Place structural bulk requests to listed wholesalers. Monitor supplier outstanding debts, record bulk orders, and streamline back-of-house warehouses.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SOCIAL PROOF & PORTFOLIO IMAGES */}
          <section className="py-20">
            <div className="px-4 mx-auto max-w-7xl">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-4">
                <div className="space-y-2">
                  <h3 className="text-xs uppercase font-mono tracking-[0.2em] text-amber-500 font-bold">Proof Over Promising</h3>
                  <h4 className="text-3xl font-extrabold text-white">Businesses Already Powered By Our Systems</h4>
                </div>
                <button 
                  onClick={() => setActiveTab('cases')}
                  className="px-5 py-2.5 text-xs text-amber-500 border border-amber-500/30 rounded-lg hover:bg-amber-500/5 transition-all font-mono"
                >
                  VIEW DETAILED CASE STUDY PAGES
                </button>
              </div>

              {/* Grid with visual cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {caseStudiesList.map((cs, index) => (
                  <div 
                    key={index} 
                    className="group border border-zinc-800 rounded-2xl bg-zinc-900/20 overflow-hidden hover:border-zinc-700 transition-all shadow-xl flex flex-col"
                  >
                    <div className="h-48 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10"></div>
                      <img 
                        src={cs.image} 
                        alt={cs.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400";
                        }}
                      />
                      <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border bg-black/80 border-amber-500/30 text-amber-500">
                        {cs.industry}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-zinc-500 text-xs">
                          <MapPin size={12} />
                          <span>{cs.location}</span>
                        </div>
                        <h4 className="text-xl font-bold text-white group-hover:text-amber-500 transition-colors uppercase font-mono">{cs.name}</h4>
                        <p className="text-xs text-zinc-400 line-clamp-3">
                          <span className="text-red-400 font-semibold block uppercase text-[10px] mb-0.5">Problem:</span>
                          {cs.problem}
                        </p>
                        <p className="text-xs text-zinc-300 line-clamp-3">
                          <span className="text-emerald-400 font-semibold block uppercase text-[10px] mb-0.5">Solution:</span>
                          {cs.solution}
                        </p>
                      </div>

                      <div className="border-t border-zinc-800/80 pt-4 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-mono text-zinc-500">Outcome</span>
                          <p className="text-sm font-bold text-green-400 font-mono">{cs.results}</p>
                        </div>
                        <button 
                          onClick={() => {
                            setActiveTab('cases');
                            window.scrollTo(0, 0);
                          }}
                          className="p-2 bg-zinc-900 text-zinc-400 rounded-lg hover:text-white transition-colors"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* DYNAMIC BLUEPRINT PREVIEW WHEEL */}
          <section className="py-20 border-t border-zinc-900 bg-zinc-950 overflow-hidden">
            <div className="px-4 mx-auto max-w-7xl">
              <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">INDUSTRY BLUEPRINTS</span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Pre-Configured Out of the Box.</h3>
                <p className="text-sm text-zinc-400">We do not believe in generic dashboards. When you input your industry during creation, our CARSS engine instantly deploys tailored modules, structures, and indices with zero code required.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { name: 'Pharmacy', desc: 'Expiry Tracking & Dispensing', icon: <Pill size={20} /> },
                  { name: 'Hospitality', desc: 'Room Status & Reservations', icon: <Building2 size={20} /> },
                  { name: 'Restaurant', desc: 'POS, QR Tables & Kitchen Logs', icon: <Coffee size={20} /> },
                  { name: 'Retail', desc: 'SKU Inventory & Debts', icon: <ShoppingBag size={20} /> },
                  { name: 'Supermarket', desc: 'Bulk Pack-splitting & Reconciles', icon: <Layers size={20} /> },
                  { name: 'Hospital', desc: 'Patient Inflow & Dispensaries', icon: <Activity size={20} /> },
                  { name: 'Laboratory', desc: 'Samples, Tests & Reagents', icon: <Activity size={20} /> },
                  { name: 'Warehouse', desc: 'Transfers & Suppliers Cargo', icon: <Store size={20} /> },
                  { name: 'Distribution', desc: 'Bulk Outlets Shipments', icon: <LineChart size={20} /> },
                  { name: 'Salon', desc: 'Services Commissions & Booking', icon: <Users size={20} /> }
                ].map((ind, i) => (
                  <div 
                    key={i} 
                    onClick={() => onCreateBusinessTrigger(ind.name as IndustryBlueprint)}
                    className="border border-zinc-900 bg-zinc-900/10 p-5 rounded-xl text-center space-y-3 hover:border-amber-500/30 hover:bg-zinc-900/30 transition-all cursor-pointer group active:scale-95"
                  >
                    <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-amber-500 group-hover:border-amber-500/20 transition-all flex items-center justify-center mx-auto">
                      {ind.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-200 uppercase tracking-tight group-hover:text-white">{ind.name}</h4>
                      <p className="text-[10px] text-zinc-500 leading-tight mt-1 group-hover:text-zinc-400">{ind.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Conversion Footnote banner */}
              <div className="mt-16 border border-zinc-800 rounded-3xl p-8 lg:p-12 bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="space-y-2 text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">Let's Get Your Business Online Today.</h4>
                  <p className="text-sm text-zinc-400 max-w-xl">No manual setups, no developers to hire, and no upfront subscriptions. Choose your blueprint and get structured operations immediately.</p>
                </div>
                <button 
                  onClick={() => onCreateBusinessTrigger()}
                  className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all text-black font-bold font-mono rounded-xl shadow-lg shadow-amber-500/20 text-sm whitespace-nowrap"
                >
                  CREATE YOUR BUSINESS NOW
                </button>
              </div>

            </div>
          </section>
        </main>
      )}

      {/* 2. ABOUT SCREENS */}
      {activeTab === 'about' && (
        <main className="py-20 max-w-4xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-bold">About SS&S Platform</span>
            <h2 className="text-4xl font-extrabold text-white uppercase tracking-tight">Our Mission & Ground Realities</h2>
            <p className="text-zinc-400 text-md max-w-2xl mx-auto">
              We did not build Sales Stock & Supply in academic labs or luxury coworking hubs. 
              We built it sitting with merchants, checking ledgers inside hot container retail outlets in Lagos, Nairobi, and Rwanda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <h3 className="text-lg font-bold text-amber-500 uppercase font-mono">The African Merchant Challenge</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Most SME software assumes high-bandwidth connections, corporate iPads, stable power grids, and employees having degrees in bookkeeping. 
                In reality, business owners manage multiple shops via basic mobiles, using shifting casual cashiers, over weak 3G towers. Value leakage on products averages 15% due to staff discrepancies, expiry oversights, and unrecorded customer credits.
              </p>
            </div>
            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <h3 className="text-lg font-bold text-zinc-200 uppercase font-mono">Our Product Guardrails</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We enforce three core rules:
                * **Absolute Simplicity First:** All workflows map to literal operational items ("Create Sale", "Count Stock", "Pay Supplier").
                * **Mobile Sovereignty:** Ensure 100% features work smoothly on mobile screens with easy big-button tapping.
                * **CARSS Trust Architecture:** Strict cryptographic transaction signing prevents receipt tampering.
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-10 text-center space-y-4">
            <h3 className="text-xl font-bold text-white uppercase font-mono">Our Operational Hubs</h3>
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto text-xs text-zinc-500">
              <div>
                <span className="font-bold text-zinc-300 block">NIGERIA</span>
                Lekki Phase 1, Lagos
              </div>
              <div>
                <span className="font-bold text-zinc-300 block">KENYA</span>
                Kilimani, Nairobi
              </div>
              <div>
                <span className="font-bold text-zinc-300 block">RWANDA</span>
                Kigali Heights, Kigali
              </div>
            </div>
          </div>
        </main>
      )}

      {/* 3. FEATURES SCREEN */}
      {activeTab === 'features' && (
        <main className="py-20 max-w-5xl mx-auto px-4 space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-bold">Comprehensive Capabilities</span>
            <h2 className="text-4xl font-extrabold text-white uppercase">One Suite. Universal Controls.</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto">Every business workspace created on SS&S receives our foundation suite, which communicates directly with our background secure transaction vault CARSS.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-500 flex items-center justify-center">
                <Coins size={20} />
              </div>
              <h4 className="text-md font-bold text-white font-mono uppercase">Lite POS Register</h4>
              <p className="text-xs text-zinc-400">Add custom items to carts, process checkouts, select payments (Cash, Transfer, Card, MoMo), and print cryptographic receipts instantly on mobile thermal printers.</p>
            </div>

            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-500 flex items-center justify-center">
                <Layers size={20} />
              </div>
              <h4 className="text-md font-bold text-white font-mono uppercase">Multi-Branch Transfers</h4>
              <p className="text-xs text-zinc-400">Transfer inventory stock securely from primary central warehouses to retail satellite branches. Prevent stock from disappearing mid-transit with status trackers.</p>
            </div>

            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-500 flex items-center justify-center">
                <Clock size={20} />
              </div>
              <h4 className="text-md font-bold text-white font-mono uppercase">Shifts Float Audit</h4>
              <p className="text-xs text-zinc-400">Force cashiers to input starting cash floats and closing balances. Automatic calculations matching sales logs against physical balances instantly raise warning flags.</p>
            </div>

            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-500 flex items-center justify-center">
                <Users size={20} />
              </div>
              <h4 className="text-md font-bold text-white font-mono uppercase">Supplier Debt Tracking</h4>
              <p className="text-xs text-zinc-400">Keep clear ledger tabs on outstanding payments owed to wholesalers. Mark partial payments and verify supply histories transparently.</p>
            </div>

            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-500 flex items-center justify-center">
                <Shield size={20} />
              </div>
              <h4 className="text-md font-bold text-white font-mono uppercase">Strict CARSS Isolation</h4>
              <p className="text-xs text-zinc-400">Employees see only localized registers while owners view high-level revenue figures. Database queries use tenant isolated policies to block data leaks.</p>
            </div>

            <div className="border border-zinc-900 p-6 rounded-xl bg-zinc-900/10 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-500 flex items-center justify-center">
                <LineChart size={20} />
              </div>
              <h4 className="text-md font-bold text-white font-mono uppercase">Simplified BI Reports</h4>
              <p className="text-xs text-zinc-400">Skip cluttered technical spreadsheets. View immediate breakdowns of today's exact cash counts, popular goods, and warning signals on expiry dates.</p>
            </div>
          </div>
        </main>
      )}

      {/* 4. INDUSTRIES SCREEN */}
      {activeTab === 'industries' && (
        <main className="py-20 max-w-5xl mx-auto px-4 space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-bold">Vertical Specific Blueprints</span>
            <h2 className="text-4xl font-extrabold text-white uppercase">Industry-Tailored Engine Rigs</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto">Different businesses require completely different software behavior. Selecting your blueprint on workspace creation loads pre-configured states.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-zinc-900 p-6 rounded-2xl bg-zinc-900/10 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500"><Pill size={20} /></div>
                <h3 className="text-lg font-bold text-white uppercase font-mono">PHARMACY BLUEPRINT</h3>
              </div>
              <ul className="space-y-2 text-xs text-zinc-400 list-disc list-inside">
                <li><strong className="text-zinc-200">Expiry Tracking:</strong> Highlight and sort stock items based on remaining shelf life.</li>
                <li><strong className="text-zinc-200">Batch Control:</strong> Track drug batches and enforce recall flags if issues arise.</li>
                <li><strong className="text-zinc-200">Prescription Dispensation:</strong> Dispense drugs safely with dose approvals logs.</li>
              </ul>
              <button onClick={() => onCreateBusinessTrigger('Pharmacy')} className="text-xs font-mono text-amber-500 hover:text-amber-400 uppercase font-bold tracking-wider flex items-center gap-1">PROVISION PHARMACY ENGINE <ChevronRight size={14} /></button>
            </div>

            <div className="border border-zinc-900 p-6 rounded-2xl bg-zinc-900/10 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500"><Building2 size={20} /></div>
                <h3 className="text-lg font-bold text-white uppercase font-mono">HOSPITALITY BLUEPRINT</h3>
              </div>
              <ul className="space-y-2 text-xs text-zinc-400 list-disc list-inside">
                <li><strong className="text-zinc-200">Room Booking Grid:</strong> Real-time room booking grids and calendar arrays.</li>
                <li><strong className="text-zinc-200">Central Guest Ledger:</strong> Track guest room services, transport, and laundry in a simple checkout invoice.</li>
                <li><strong className="text-zinc-200">Reservation status:</strong> Prevent double-bookings with automated OTA reserves.</li>
              </ul>
              <button onClick={() => onCreateBusinessTrigger('Hospitality')} className="text-xs font-mono text-amber-500 hover:text-amber-400 uppercase font-bold tracking-wider flex items-center gap-1">PROVISION HOSPITALITY ENGINE <ChevronRight size={14} /></button>
            </div>

            <div className="border border-zinc-900 p-6 rounded-2xl bg-zinc-900/10 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500"><Coffee size={20} /></div>
                <h3 className="text-lg font-bold text-white uppercase font-mono">RESTAURANT & BAR BLUEPRINT</h3>
              </div>
              <ul className="space-y-2 text-xs text-zinc-400 list-disc list-inside">
                <li><strong className="text-zinc-200">QR-Table Ordering:</strong> Easily allocate orders to specific VIP tables or bar counters.</li>
                <li><strong className="text-zinc-200">Kitchen Routing:</strong> Route orders straight to kitchen screens, preventing chef delays.</li>
                <li><strong className="text-zinc-200">Liquid Reconciliations:</strong> Track spirits by standard milliliter pours to identify thefts.</li>
              </ul>
              <button onClick={() => onCreateBusinessTrigger('Restaurant')} className="text-xs font-mono text-amber-500 hover:text-amber-400 uppercase font-bold tracking-wider flex items-center gap-1">PROVISION RESTAURANT ENGINE <ChevronRight size={14} /></button>
            </div>

            <div className="border border-zinc-900 p-6 rounded-2xl bg-zinc-900/10 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500"><ShoppingBag size={20} /></div>
                <h3 className="text-lg font-bold text-white uppercase font-mono">RETAIL & SUPERMARKET BLUEPRINT</h3>
              </div>
              <ul className="space-y-2 text-xs text-zinc-400 list-disc list-inside">
                <li><strong className="text-zinc-200">Supplier Ledger:</strong> Keep debt tabs on bulk suppliers (like Dangote Group).</li>
                <li><strong className="text-zinc-200">Barcodes & SKUs:</strong> Auto-scan items using mobile phone rear cameras.</li>
                <li><strong className="text-zinc-200">Quantity Splitting:</strong> Break open bulk cartons into single-unit retail SKUs.</li>
              </ul>
              <button onClick={() => onCreateBusinessTrigger('Retail')} className="text-xs font-mono text-amber-500 hover:text-amber-400 uppercase font-bold tracking-wider flex items-center gap-1">PROVISION RETAIL ENGINE <ChevronRight size={14} /></button>
            </div>
          </div>
        </main>
      )}

      {/* 5. CASE STUDIES PAGE */}
      {activeTab === 'cases' && (
        <main className="py-20 max-w-5xl mx-auto px-4 space-y-16">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-bold">Customer Outcomes</span>
            <h2 className="text-4xl font-extrabold text-white uppercase">Real Outcomes, Real Numbers</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto">We measure our platform successes by dollars saved and leakages plugged in physical African enterprises.</p>
          </div>

          <div className="space-y-12">
            {caseStudiesList.map((cs, i) => (
              <div key={i} className="border border-zinc-950 rounded-2xl overflow-hidden bg-zinc-900/10 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
                <div className="lg:col-span-4 h-64 lg:h-full rounded-xl overflow-hidden">
                  <img 
                    src={cs.image} 
                    alt={cs.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400";
                    }}
                  />
                </div>
                <div className="lg:col-span-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-mono font-bold uppercase">{cs.industry}</span>
                    <h3 className="text-2xl font-black text-white font-mono uppercase mt-1">{cs.name}</h3>
                    <div className="text-zinc-500 text-xs flex items-center space-x-1"><MapPin size={12} /><span>{cs.location}</span></div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-zinc-900">
                      <div>
                        <span className="text-red-400 text-[10px] uppercase font-bold font-mono">The Operating Problem</span>
                        <p className="text-xs text-zinc-400 mt-1">{cs.problem}</p>
                      </div>
                      <div>
                        <span className="text-emerald-400 text-[10px] uppercase font-bold font-mono">The SS&S Workflow Solution</span>
                        <p className="text-xs text-zinc-300 mt-1">{cs.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-zinc-900 pt-4 flex items-center justify-between col-span-2">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-500">Key Result Metric</span>
                      <h4 className="text-2xl font-mono font-bold text-green-400">{cs.results}</h4>
                    </div>
                    <button 
                      onClick={() => onCreateBusinessTrigger(cs.industry as IndustryBlueprint)} 
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono rounded-lg active:scale-95 transition-all uppercase"
                    >
                      PROVISION WORKSPACE FOR {cs.name.split(' ')[0]}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* 6. PRICING SCREEN */}
      {activeTab === 'pricing' && (
        <main className="py-20 max-w-4xl mx-auto px-4 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-bold">Simple Localized Subscriptions</span>
            <h2 className="text-4xl font-extrabold text-white uppercase">Affordable Predictability</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto">No foreign exchange surprises. Locked localized billing currencies for NGN, KES, and USD.</p>
            
            <div className="inline-flex items-center space-x-3 bg-zinc-900 p-1.5 rounded-lg border border-zinc-800">
              {(['NGN', 'KES', 'USD'] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-3 py-1 text-xs font-bold rounded ${currency === curr ? 'bg-amber-500 text-black' : 'text-zinc-400 hover:text-white'}`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Standard Tier */}
            <div className="border border-zinc-900 rounded-2xl p-6 bg-zinc-900/10 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded bg-zinc-800 text-[10px] font-mono tracking-wider font-bold text-zinc-300 uppercase">Starter Tier</span>
                <h3 className="text-2xl font-bold text-white uppercase font-mono">SS&S Core</h3>
                <p className="text-xs text-zinc-400">Great for individual general stores, independent chemists, salons, and cafés.</p>
                <div className="text-3xl font-mono font-bold text-amber-500">{plans.starter[currency]} <span className="text-xs text-zinc-500 font-normal">/ month</span></div>
                
                <hr className="border-zinc-900" />
                
                <ul className="space-y-2 text-xs text-zinc-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> 1 Store Branch Allowed</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Full POS Register Access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Core Inventory & Expiry Watch</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Standard Daily Shift Logs</li>
                </ul>
              </div>
              <button onClick={() => onCreateBusinessTrigger()} className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white transition-all font-mono font-bold text-xs rounded-xl border border-zinc-800 uppercase">CREATE BUSINESS</button>
            </div>

            {/* Growth Tier */}
            <div className="border border-amber-500/30 rounded-2xl p-6 bg-amber-500/5 space-y-6 relative flex flex-col justify-between">
              <span className="absolute -top-3 right-4 px-2 py-1 bg-amber-500 text-black text-[9px] font-mono font-black uppercase rounded">Best for Growth</span>
              <div className="space-y-4">
                <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono tracking-wider font-bold text-amber-500 uppercase">Enterprise Platform</span>
                <h3 className="text-2xl font-bold text-white uppercase font-mono">SS&S Growth</h3>
                <p className="text-xs text-zinc-400">Perfect for multi-branch supermarkets, pharmaceutical groups, apartments networks, and lounges.</p>
                <div className="text-3xl font-mono font-bold text-amber-500">{plans.growth[currency]} <span className="text-xs text-zinc-500 font-normal">/ month</span></div>
                
                <hr className="border-zinc-800" />
                
                <ul className="space-y-2 text-xs text-zinc-300">
                   <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Unlimited Store Branches</li>
                   <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Real-Time Stock Transfer network</li>
                   <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Advanced Supplier Debt Ledger</li>
                   <li className="flex items-center gap-2"><CheckCircle2 className="text-amber-500" size={14} /> Multiple Cashier Workspaces</li>
                </ul>
              </div>
              <button onClick={() => onCreateBusinessTrigger()} className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black transition-all font-mono font-bold text-xs rounded-xl shadow-lg shadow-amber-500/10 uppercase">CREATE BUSINESS</button>
            </div>
          </div>
        </main>
      )}

      {/* 7. CONTACT SCREEN */}
      {activeTab === 'contact' && (
        <main className="py-20 max-w-4xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-bold">Operational Support</span>
            <h2 className="text-4xl font-extrabold text-white uppercase">Connect With Regional Hubs</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto">We operate physical local offices. Get in touch with our customer service developers for immediate on-the-ground support.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6">
            <div className="space-y-6">
              <div className="border border-zinc-900 p-5 rounded-xl bg-zinc-900/10 space-y-2">
                <h4 className="text-sm font-bold text-amber-500 font-mono">WEST AFRICA HEADQUARTERS</h4>
                <p className="text-xs text-zinc-400">Suite 12, Admiralty Way, Lekki Phase 1, Lagos, Nigeria</p>
                <span className="text-xs text-zinc-500 font-mono font-semibold">+234 812 555 1234</span>
              </div>
              
              <div className="border border-zinc-900 p-5 rounded-xl bg-zinc-900/10 space-y-2">
                <h4 className="text-sm font-bold text-amber-500 font-mono">EAST AFRICA REGIONAL OFFICE</h4>
                <p className="text-xs text-zinc-400">Floor 4, Galana Plaza, Galana Road, Kilimani, Nairobi, Kenya</p>
                <span className="text-xs text-zinc-500 font-mono font-semibold">+254 20 864 7780</span>
              </div>

              <div className="border border-zinc-900 p-5 rounded-xl bg-zinc-900/10 space-y-2">
                <h4 className="text-sm font-bold text-amber-500 font-mono">RWANDA TECHNICAL OFFICE</h4>
                <p className="text-xs text-zinc-400">Level 2, Kigali Heights, KG 7 Ave, Kigali, Rwanda</p>
                <span className="text-xs text-zinc-500 font-mono font-semibold">+250 788 300 1102</span>
              </div>
            </div>

            {/* Direct message card */}
            <div className="border border-zinc-900 p-6 rounded-2xl bg-zinc-950 space-y-4">
              <h3 className="text-md font-bold text-white uppercase font-mono">Send An Inquiry</h3>
              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="text-zinc-400">Name</label>
                  <input type="text" placeholder="John Obi" className="w-full bg-zinc-905 bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-400">Email Address</label>
                  <input type="email" placeholder="john@mybusiness.com" className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-400">Message</label>
                  <textarea rows={3} placeholder="Tell us how we can assist your retail store, restaurant, or pharmacy." className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-white" />
                </div>
                <button 
                  onClick={() => alert("Message simulated successfully! We will connect within 2 hrs.")}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold font-mono rounded-lg transition-all uppercase"
                >
                  SEND INQUIRY
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-12 bg-zinc-950/80">
        <div className="px-4 mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-widest uppercase">SALES STOCK & SUPPLY</h4>
            <p className="text-xs text-zinc-500">Run Your Business. Not Your Spreadsheets. The comprehensive operating system designed for African retailers, hospitality complexes, pharmacies, and outlets.</p>
          </div>
          <div>
            <h5 className="text-xs font-mono font-bold uppercase text-zinc-400 mb-3">BLUEPRINTS</h5>
            <ul className="space-y-1.5 text-xs text-zinc-500">
              <li><button onClick={() => onCreateBusinessTrigger('Retail')} className="hover:text-amber-500">Retail & Grocers</button></li>
              <li><button onClick={() => onCreateBusinessTrigger('Hospitality')} className="hover:text-amber-500">Apartments & Lodges</button></li>
              <li><button onClick={() => onCreateBusinessTrigger('Pharmacy')} className="hover:text-amber-500">Pharmacies & Clinics</button></li>
              <li><button onClick={() => onCreateBusinessTrigger('Restaurant')} className="hover:text-amber-500">Restaurants & Lounges</button></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-mono font-bold uppercase text-zinc-400 mb-3">ENGINE LOGIC</h5>
            <ul className="space-y-1.5 text-xs text-zinc-500">
              <li><button onClick={onNavigateToDocs} className="hover:text-amber-400">CARSS Ledger specs</button></li>
              <li><button onClick={onNavigateToDocs} className="hover:text-amber-400">Postgres Database Schema</button></li>
              <li><button onClick={onNavigateToDocs} className="hover:text-amber-400">Tenant Isolation API</button></li>
              <li><button onClick={onNavigateToDocs} className="hover:text-amber-400">Launch Checklist (20)</button></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-mono font-bold uppercase text-zinc-400 mb-3 font-semibold">SECURITY</h5>
            <p className="text-[11px] text-zinc-500 font-mono hover:text-zinc-400 leading-snug">
              Every data connection bound to standard SHA-256 encrypted transaction blocks. Fully compliant with modern RLS multi-tenant isolated protocols.
            </p>
          </div>
        </div>
        <div className="px-4 mx-auto max-w-7xl mt-8 pt-8 border-t border-zinc-900 text-center text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
          © {new Date().getFullYear()} SALES STOCK & SUPPLY (SS&S) AFRICA. ALL RIGHTS SECURED. CARSS™ TRANSACTION ENGINE LICENSED.
        </div>
      </footer>

    </div>
  );
}
