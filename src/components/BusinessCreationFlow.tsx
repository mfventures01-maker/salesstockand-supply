import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ChevronRight, 
  ChevronLeft, 
  ArrowRight, 
  Smartphone, 
  Mail, 
  User, 
  Briefcase, 
  Globe, 
  CheckCircle2, 
  Sparkles, 
  Atom, 
  Database,
  Terminal,
  Layers,
  MapPin
} from 'lucide-react';
import { IndustryBlueprint, Business } from '../types';

interface BusinessCreationFlowProps {
  initialIndustry?: IndustryBlueprint;
  onBusinessCreated: (business: Business) => void;
  onCancel: () => void;
}

const COUNTRIES = [
  { name: 'Nigeria', code: '+234', currency: 'NGN', flag: '🇳🇬' },
  { name: 'Ghana', code: '+233', currency: 'GHS', flag: '🇬🇭' },
  { name: 'Kenya', code: '+254', currency: 'KES', flag: '🇰🇪' },
  { name: 'Uganda', code: '+256', currency: 'UGX', flag: '🇺🇬' },
  { name: 'South Africa', code: '+27', currency: 'ZAR', flag: '🇿🇦' },
  { name: 'Rwanda', code: '+250', currency: 'RWF', flag: '🇷🇼' },
  { name: 'Tanzania', code: '+255', currency: 'TZS', flag: '🇹🇿' },
  { name: 'Zambia', code: '+260', currency: 'ZMW', flag: '🇿🇲' },
  { name: 'Cameroon', code: '+237', currency: 'XAF', flag: '🇨🇲' }
];

const INDUSTRIES: { name: IndustryBlueprint; label: string; desc: string; icon: string }[] = [
  { name: 'Retail', label: 'Retail & General Shop', desc: 'General product SKU management, barcode ready, supplier debts tracking.', icon: '🛍️' },
  { name: 'Supermarket', label: 'Supermarket', desc: 'Large inventory capacity, package-splitting from cartons to single items.', icon: '🛒' },
  { name: 'Pharmacy', label: 'Pharmacy & Chemist', desc: 'Batch control, expiry dates sorting, dispensing logs, dosage limits.', icon: '💊' },
  { name: 'Hospitality', label: 'Hospitality (Hotels/Lodge)', desc: 'Room matrix grid, bookings tracking, laundry & customer accounts.', icon: '🏨' },
  { name: 'Restaurant', label: 'Restaurant & Bar', desc: 'Table allocations, kitchen orders (KOT), liquid measure controls.', icon: '🍔' },
  { name: 'Hospital', label: 'Hospital & Clinic', desc: 'Patient check-ins, medical dispensaries, consultation bill records.', icon: '🏥' },
  { name: 'Laboratory', label: 'Laboratory Diagnostics', desc: 'Diagnostic testing packages, sample tracking, chemical inventories.', icon: '🧪' },
  { name: 'Warehouse', label: 'Warehouse Hub', desc: 'B2B bulk shipments, multi-branch stock transfers, supplier records.', icon: '🏭' },
  { name: 'Distribution', label: 'Distribution Network', desc: 'Logistics routes dispatched tracking, wholesale vendor ledgers.', icon: '🚚' },
  { name: 'Salon', label: 'Salon & Spa Services', desc: 'Beautician commissions tracking, calendar queues, products retail.', icon: '✂️' }
];

export default function BusinessCreationFlow({ 
  initialIndustry, 
  onBusinessCreated, 
  onCancel 
}: BusinessCreationFlowProps) {
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState<IndustryBlueprint>(initialIndustry || 'Retail');
  const [country, setCountry] = useState('Nigeria');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  
  // Provisioning compiler simulator states
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [provisioningLogs, setProvisioningLogs] = useState<string[]>([]);
  const [provisionProgress, setProvisionProgress] = useState(0);

  // Auto generate secure subdomain preview
  useEffect(() => {
    if (businessName) {
      const cleanSub = businessName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      setSubdomain(cleanSub || 'my-business');
    } else {
      setSubdomain('');
    }
  }, [businessName]);

  const activeCountryObj = COUNTRIES.find(c => c.name === country) || COUNTRIES[0];

  const handleNext = () => {
    if (step === 1 && !businessName.trim()) return;
    if (step === 4 && !phone.trim()) return;
    if (step === 5 && !email.trim()) return;
    if (step === 6 && !ownerName.trim()) return;
    
    setStep(step + 1);
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const startProvisioning = () => {
    setIsProvisioning(true);
    setProvisionProgress(0);
    setProvisioningLogs([]);

    const logsArray = [
      `[CARSS SYSTEM CLIENT] Connecting to central auth ledger...`,
      `[CARSS SECURE ENDPOINT] Creating Organization UUID node for "${businessName}"...`,
      `[CARSS DATABASE] Setting subdomain mapping: http://${subdomain}.salesstockandsupply.com`,
      `[CARSS MEMBERSHIP] Generating Owner Privilege Token for admin "${ownerName}"...`,
      `[CARSS MEMBERSHIP] Injecting roles configuration keys: ['Owner', 'Manager', 'Cashier', 'Pharmacist', 'Storekeeper']`,
      `[BLUEPRINT COMPILER] Deploying core workspace template: "${industry}" Blueprint Rig...`,
      `[BLUEPRINT INJECT] Mounting industry-specific data controllers...`,
      ...(industry === 'Pharmacy' ? [
        `[BLUEPRINT DRUGS] Seeding Drug Expiry Date Trackers & Batch structures...`,
        `[BLUEPRINT DRUGS] Establishing Batch code registers...`
      ] : []),
      ...(industry === 'Hospitality' ? [
        `[BLUEPRINT HOTEL] Seeding 4 default room items & reservation matrices...`,
        `[BLUEPRINT HOTEL] Injecting hospitality layout coordinates...`
      ] : []),
      ...(industry === 'Restaurant' ? [
        `[BLUEPRINT FOOD] Loading hotPOS triggers: Chapman Cocktail, Suya Platter, Chicken Jollof...`,
        `[BLUEPRINT FOOD] Seeding digital VIP table allocation keys...`
      ] : []),
      `[BLUEPRINT INVENTORY] Seeding high-velocity items categorized catalog into local DB...`,
      `[BLUEPRINT SUPPLIERS] Binding regional distributors: Emzor, Dangote Foods, EABL...`,
      `[CARSS SHIFTS] Deploying Cashier Float Register controls...`,
      `[CARSS ENGINE] Generating initial organizational Audit Block Ledger point...`,
      `[CARSS LEDGER] Handshaking ledger validation index with secure central server...`,
      `[WORKSPACE ACTIVATOR] Verified tenant boundaries. Strict Row-Level-Security (RLS) active.`,
      `[WORKSPACE ACTIVATOR] Provisioning successful! Workspace is fully ready for business.`
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logsArray.length) {
        setProvisioningLogs(prev => [...prev, logsArray[currentLogIndex]]);
        setProvisionProgress(Math.min(100, Math.round(((currentLogIndex + 1) / logsArray.length) * 100)));
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onBusinessCreated({
            id: 'tenant-' + Math.random().toString(36).substr(2, 9),
            name: businessName,
            industry,
            country,
            phone: activeCountryObj.code + ' ' + phone,
            email,
            ownerName,
            subdomain,
            createdAt: new Date().toISOString()
          });
        }, 1200);
      }
    }, 250);
  };

  return (
    <div className="min-h-screen text-zinc-100 bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambience grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20"></div>
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-600/5 rounded-full filter blur-3xl pointer-events-none"></div>

      {/* RENDER DYNAMIC PROVISIONER LOADER */}
      {isProvisioning ? (
        <div className="w-full max-w-2xl border border-zinc-800 rounded-2xl bg-zinc-900 p-8 shadow-2xl relative z-10 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center space-x-2.5">
              <Atom className="text-amber-500 animate-spin" size={24} />
              <h2 className="text-md font-bold text-white uppercase font-mono tracking-tight flex items-center gap-1.5">
                CARSS™ BluePrint Compilation Engine
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/15">
              {provisionProgress}%
            </span>
          </div>

          <p className="text-xs text-zinc-400">
            SS&S is dynamically scaling isolating nodes and mapping analytical registries for <strong className="text-white">"{businessName}"</strong>.
          </p>

          {/* Simulated Terminal Screen */}
          <div className="h-64 rounded-xl bg-black border border-zinc-900 p-4 font-mono text-[10px] text-zinc-400 overflow-y-auto space-y-2 select-all shadow-inner relative flex flex-col justify-end">
            <div className="absolute top-2 right-2 flex space-x-1">
              <div className="w-2 h-2 rounded-full bg-red-400"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
            </div>
            
            <div className="space-y-1 overflow-y-auto pr-1">
              {provisioningLogs.map((log, index) => {
                const isCarss = log.includes('[CARSS');
                const isBlueprint = log.includes('[BLUEPRINT');
                const isSuccess = log.includes('successful') || log.includes('Verified');
                
                let colorClass = 'text-zinc-500';
                if (isCarss) colorClass = 'text-amber-400/90';
                if (isBlueprint) colorClass = 'text-blue-400';
                if (isSuccess) colorClass = 'text-green-400 font-bold';

                return (
                  <div key={index} className={`${colorClass} leading-tight`}>
                    <span className="text-zinc-600 select-none mr-2">›</span>
                    {log}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full bg-zinc-950 overflow-hidden border border-zinc-900">
            <div 
              className="h-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 transition-all duration-150"
              style={{ width: `${provisionProgress}%` }}
            ></div>
          </div>

          <div className="text-center text-[10px] uppercase font-mono tracking-widest text-zinc-500">
            CARSS SECURE DUAL-ENGINE PROVISION COMPLETED AUTOMATICALLY
          </div>
        </div>
      ) : (
        /* WIZARD CARD WRAPPER */
        <div className="w-full max-w-xl border border-zinc-800/80 rounded-3xl bg-zinc-900/95 p-6 md:p-8 shadow-2xl relative z-10 space-y-8 backdrop-blur-md">
          {/* Form Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/15 py-1 px-2.5 rounded">
                STEP {step} OF 6
              </span>
              <button 
                onClick={onCancel}
                className="text-[11px] font-mono text-zinc-500 hover:text-zinc-300"
              >
                Cancel Setup
              </button>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none uppercase">
              {step === 1 && "What is the name of your enterprise?"}
              {step === 2 && "Select your Industry Blueprint"}
              {step === 3 && "Which Country is your business in?"}
              {step === 4 && "What is your main phone number?"}
              {step === 5 && "What is your administrative email?"}
              {step === 6 && "And who is the primary business owner?"}
            </h2>
            <p className="text-xs text-zinc-400">
              {step === 1 && "We auto-configure your multi-tenant isolation routing database node instantly based on this name."}
              {step === 2 && "Our compiled engine provisions tailored POS, inventory modules, supplier debt parameters, and custom BI metrics."}
              {step === 3 && "We use this to set your localized billing formats and central currency rates."}
              {step === 4 && "Used for active administrative contact and dynamic SMS checkout notification receipts."}
              {step === 5 && "This will act as your secure CARSS owner login key."}
              {step === 6 && "This generates your profile name as safe superuser on our secure audit ledgers."}
            </p>
          </div>

          {/* STEP 1: BUSINESS NAME */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                  <Briefcase size={18} />
                </div>
                <input 
                  type="text" 
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Defacto Lounge & Bar"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/50 p-3.5 pl-10 rounded-xl text-md text-white font-semibold focus:outline-none transition-all placeholder:text-zinc-650 placeholder:text-zinc-600"
                  autoFocus
                />
              </div>

              {subdomain && (
                <div className="p-3 border border-zinc-800 rounded-xl bg-zinc-950 space-y-1">
                  <span className="text-[10px] uppercase font-mono text-zinc-500 leading-none block">Proposed Tenant Workspace URL:</span>
                  <p className="text-xs text-amber-500 font-mono font-bold tracking-tight">
                    {subdomain}.<span className="text-zinc-300">salesstockandsupply.com</span>
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: INDUSTRY BLUEPRINT */}
          {step === 2 && (
            <div className="max-h-72 overflow-y-auto border border-zinc-800 rounded-xl p-2 bg-zinc-950 space-y-1.5">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.name}
                  onClick={() => setIndustry(ind.name)}
                  className={`w-full text-left p-3 rounded-lg flex items-start space-x-3 transition-colors ${
                    industry === ind.name 
                      ? 'bg-amber-500/10 border border-amber-500/30' 
                      : 'border border-transparent hover:bg-zinc-900'
                  }`}
                >
                  <span className="text-2xl mt-0.5 select-none">{ind.icon}</span>
                  <div>
                    <h4 className={`text-xs font-bold font-mono tracking-wide ${industry === ind.name ? 'text-amber-500' : 'text-zinc-200'}`}>
                      {ind.label.toUpperCase()}
                    </h4>
                    <p className="text-[10px] text-zinc-400 mt-0.5 leading-snug">{ind.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* STEP 3: COUNTRY */}
          {step === 3 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {COUNTRIES.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setCountry(c.name)}
                  className={`p-4 rounded-xl border text-center space-y-2 transition-all ${
                    country === c.name 
                      ? 'bg-amber-500/5 border-amber-500/30' 
                      : 'bg-zinc-950 border-zinc-900 hover:border-zinc-800'
                  }`}
                >
                  <span className="text-2xl select-none">{c.flag}</span>
                  <div>
                    <span className={`text-xs font-bold block ${country === c.name ? 'text-amber-400' : 'text-zinc-300'}`}>{c.name}</span>
                    <span className="text-[9px] text-zinc-500 font-mono tracking-wider">{c.currency} ({c.code})</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* STEP 4: PHONE NUMBER */}
          {step === 4 && (
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Active Business Line</label>
              <div className="flex relative items-center rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden">
                <span className="px-3.5 py-4 font-mono text-sm bg-zinc-900 border-r border-zinc-800 text-zinc-300">
                  {activeCountryObj.code}
                </span>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="e.g. 8125557788"
                  className="w-full bg-transparent p-3.5 focus:outline-none rounded-r-xl text-md text-white font-semibold font-mono"
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* STEP 5: EMAIL */}
          {step === 5 && (
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Administrative Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. manager@defactolounge.com"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/50 p-3.5 pl-10 rounded-xl text-md text-white font-semibold focus:outline-none"
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* STEP 6: OWNER NAME */}
          {step === 6 && (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g. Alhaji Obinna Adebayo"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/50 p-3.5 pl-10 rounded-xl text-md text-white font-semibold focus:outline-none"
                  autoFocus
                />
              </div>

              {/* Review card summary */}
              <div className="border border-zinc-800 rounded-xl p-4 bg-zinc-950 space-y-2.5">
                <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider font-bold">WORKSPACE REVIEW METRIC SUMMARY:</span>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div>
                    <span className="text-zinc-500 text-[10px] block">Business Name:</span>
                    <span className="font-semibold text-zinc-300">{businessName}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[10px] block">Blueprint:</span>
                    <span className="font-semibold text-amber-500 font-mono tracking-wide">{industry} engine</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[10px] block">Location:</span>
                    <span className="font-semibold text-zinc-300">{country}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[10px] block">Primary Line:</span>
                    <span className="font-semibold text-zinc-300 font-mono">{activeCountryObj.code} {phone}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CONTROL NAVIGATION ACTION BUTTONS */}
          <div className="flex items-center justify-between border-t border-zinc-800/80 pt-6">
            {step > 1 ? (
              <button 
                onClick={handlePrev}
                className="px-5 py-3 rounded-lg border border-zinc-700 hover:bg-zinc-800 hover:text-white text-zinc-400 text-xs font-mono font-bold uppercase transition-colors flex items-center gap-1.5"
              >
                <ChevronLeft size={16} />
                Back
              </button>
            ) : (
              <div></div>
            )}

            {step < 6 ? (
              <button 
                onClick={handleNext}
                disabled={
                  (step === 1 && !businessName.trim()) ||
                  (step === 4 && !phone.trim()) ||
                  (step === 5 && !email.trim())
                }
                className="px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-black text-xs font-mono font-bold uppercase transition-all tracking-tight flex items-center gap-1.5 active:scale-95"
              >
                <span>Continue</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button 
                onClick={startProvisioning}
                disabled={!ownerName.trim()}
                className="px-6 py-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-black uppercase transition-all tracking-tight flex items-center gap-1.5 active:scale-95 shadow-lg shadow-emerald-500/10"
              >
                <span>PROVISION WORKSPACE</span>
                <Sparkles size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
