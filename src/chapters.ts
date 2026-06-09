export interface SpecificationChapter {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  codeBlock?: {
    language: string;
    code: string;
  };
}

export const SPEC_CHAPTERS: SpecificationChapter[] = [
  {
    id: 'chap-1',
    title: '1. Executive Summary',
    subtitle: 'High-Level Vision & Strategic Objectives',
    content: `SALES STOCK & SUPPLY (SS&S) is an Africa-first multi-tenant business operating platform designed to solve systemic operating challenges for micro, small, and medium enterprises (MSMEs) across sub-Saharan Africa. 

Operating on a twin-engine design, the platform separates user-facing business operations (SS&S Client interface) from the underlying enterprise transaction engine, code-named CARSS (Centralized Authentication, Receipting, Shifts, and Security Engine). 

**Core Problem Solved:** African business owners experience massive value leakage due to staff fraud, missing reports, stock shortages, expiry obsolescence, and manual debt records. The "Sales → Stock → Supply" workflow makes back-of-office operations simple while keeping the interface resilient, mobile-optimized, and quick to load on mobile connections.`
  },
  {
    id: 'chap-2',
    title: '2. Conversion Strategy',
    subtitle: 'Acquisition Channels & Conversion Tactics',
    content: `Our strategy defaults to high-intent, low-cost organic business creation rather than generic marketing:
1. **The Primary Call to Action:** "CREATE BUSINESS" instead of "Create Account". We position our user onboarding as establishing a real economic engine rather than a database entry.
2. **The "Secondary CTA" Pipeline:** "JOIN EXISTING BUSINESS" for employee and partner onboarding, facilitating viral, network-driven workspace propagation.
3. **No-Card Seamless Onboarding:** Free trials that auto-provision workspace states in 10 seconds without credit card requirements, showing immediate initial value.
4. **Interactive Industry Blueprints:** Industry-specific configuration forms showing exactly how the dashboard adapts to pharmacies, lounges, or warehouses before they finalize creation.`
  },
  {
    id: 'chap-3',
    title: '3. Website Architecture',
    subtitle: 'Domain Routing & Public Nav Structure',
    content: `The marketing website operates as a high-speed conversion funnel served at \`salesstockandsupply.com\`. It is structured into 9 dedicated pages to build immediate confidence:
* **Home (\`/\`):** Hero section featuring real African business environments, immediate 'Create Business' trigger, and interactive bento widgets of the sales flow.
* **About:** Profiles representing local expertise and understanding of African market complexities.
* **Pricing:** Dual tiers (Starter and Growth) customized with localized payment support.
* **Features:** Deep-dive into Universal and Specialized industry blueprints.
* **Industries:** Interactive industry cards showing custom operational profiles (Retail, Lounge, Pharmacy, Hospital).
* **Case Studies:** Structured customer outcomes showcasing real metrics.
* **Contact:** Direct regional office lines for Lagos, Nairobi, and Kigali.
* **Login/Register:** Pathways into the CARSS dashboard workspace.`
  },
  {
    id: 'chap-4',
    title: '4. Marketing & Growth Architecture',
    subtitle: 'Referral Engines & Growth Loops',
    content: `1. **The Shared-Workspace Loop:** Whenever an owner provisions a business, staff are invited via SMS and WhatsApp. Each staff member invited acts as a potential future business creator.
2. **Customer Loyalty System:** Digital receipting enables merchants to trigger SMS/WhatsApp loyalty notifications. Users receiving loyalty balances see: "Powered by Sales Stock & Supply".
3. **Regional High-Touch Onboarding:** "On-The-Ground" business developers in market clusters (e.g., Alaba Market in Lagos, Kenya CBD) offering 10-minute digital transformations, setting up hardware integrations in real time.`
  },
  {
    id: 'chap-5',
    title: '5. Case Study Architecture',
    subtitle: 'Detailed Breakdown of High-Performing Businesses',
    content: `We highlight five prominent African business case studies, showing the challenges and the SS&S solutions:

* **Fobbs Apartments (Hospitality, Rwanda/Nigeria):** Faced 40% cabin vacancy rates and booking double-entries. SS&S centralized check-ins, guest accounts, and room service into a unified dashboard, boosting bookings by 28%.
* **Defacto Lounge & Bar (Hospitality/Restaurant, Nigeria):** Severe staff leakage on liquor sales and table orders. SS&S deployed QR-code digital menus and table-bound POS, reducing stock reconciliation errors to less than 1%.
* **Authentication Systems & Multi-Branch Access:** Restoring security transparency across distributed locations with real-time audit logs.
* **Loyalty & Customer Retention:** Drive repetitive spend via instant discount rewards sent directly after sales.
* **Business Intelligence Dashboards:** High-level charts analyzing revenue vs cost without spreadsheet clutter.`
  },
  {
    id: 'chap-6',
    title: '6. SaaS Architecture',
    subtitle: 'Multi-Tenant Lifecycle & Engine Segregation',
    content: `The platform enforces a strict separation:
* **The SS&S UI Client:** Lightweight React SPA optimized for mobile and slow networks. It communicates with the database via highly structured cached queries.
* **The CARSS Engine:** Running on a secure backend. CARSS handles mission-critical accounting calculations, shift changes, multi-user privilege scopes, payment routing, and audit logs.
* CARSS isolates raw structural operations from client manipulation, protecting core database states from fraudulent browser manipulations.`
  },
  {
    id: 'chap-7',
    title: '7. Tenant Architecture',
    subtitle: 'Logical Hierarchical Workspace Isolation',
    content: `Organizations are isolated logically using Row Level Security (RLS) policies within a unified Postgres database instance.
The structural hierarchy is enforced on every command:
\`Platform → Organizations (Tenants) → Branches → Departments → Users → Operations\`

Every user has a \`membership\` binding them to an Organization with strict roles (\`Owner\`, \`Branch Manager\`, \`Cashier\`, \`Pharmacist\`, \`Guest\`).`
  },
  {
    id: 'chap-8',
    title: '8. Blueprint Architecture',
    subtitle: 'The Dynamic Provisioning Engine',
    content: `When a customer fills out the Business Creation Flow, the Blueprint Engine automatically configures specific features:
* **Pharmacy Blueprint:** Installs batch-tracking, expiry date models, prescription dispensing approvals, and regulatory reporting.
* **Hospitality Blueprint:** Installs room booking matrices, table layouts, kitchen order tickets (KOT), and guest billing.
* **Retail/Supermarket Blueprint:** Installs supplier debt models, stock transfer logs, barcodes, and automated inventory reconciliation.`
  },
  {
    id: 'chap-9',
    title: '9. Database Architecture',
    subtitle: 'Production-Grade SQL Schema Definition',
    content: `The complete database structure utilizes PostgreSQL with strict indices, constraints, and Row-Level Security policies to prevent tenant data leakage. Execute this compilation on the provisioned Supabase or Cloud SQL container:`,
    codeBlock: {
      language: 'sql',
      code: `-- SQL Production-Grade Database Blueprint Schema for SS&S Platform
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Organizations (Multi-Tenant Core)
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    subdomain VARCHAR(100) UNIQUE NOT NULL,
    country VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_organizations_subdomain ON organizations(subdomain);

-- 2. Branches
CREATE TABLE branches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_branches_org ON branches(org_id);

-- 3. Users, Roles & Memberships
CREATE TABLE memberships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL, -- Ties to Auth UID
    role VARCHAR(50) CHECK (role IN ('Owner', 'Admin', 'Manager', 'Cashier', 'Pharmacist', 'Storekeeper')),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_memberships_user_org ON memberships(user_id, org_id);

-- 4. Products & Inventory Control
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price INT NOT NULL, -- Amount in local currency sub-units (e.g. kobo, cents)
    cost INT NOT NULL,  -- Amount in local currency sub-units 
    stock INT DEFAULT 0,
    min_stock INT DEFAULT 10,
    expiry_date DATE, -- For Pharmacies & Restaurants
    batch_number VARCHAR(100), -- For Pharmacies
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(org_id, sku)
);
CREATE INDEX idx_products_org_sku ON products(org_id, sku);

-- 5. Transactions, Orders & Shifts
CREATE TABLE shifts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    staff_name VARCHAR(255) NOT NULL,
    start_time TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP WITH TIME ZONE,
    starting_cash INT NOT NULL,
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Closed'))
);

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    shift_id UUID REFERENCES shifts(id),
    total INT NOT NULL,
    payment_method VARCHAR(50) CHECK (payment_method IN ('Cash', 'Card', 'MobileMoney', 'BankTransfer')),
    reference_id VARCHAR(100) UNIQUE NOT NULL, -- CARSS secure unique reference
    status VARCHAR(50) DEFAULT 'Completed',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Row Level Security Roles
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON products
    FOR ALL
    USING (org_id = CURRENT_SETTING('app.current_org_id')::UUID);`
    }
  },
  {
    id: 'chap-10',
    title: '10. API Architecture',
    subtitle: 'REST, RPC & Event Payload Protocols',
    content: `SS&S Frontend communicates securely with the CARSS Backend through versioned JSON payloads:`,
    codeBlock: {
      language: 'json',
      code: `{
  "api_version": "v1",
  "endpoint": "/api/v1/carss/transaction/reconcile",
  "request": {
    "org_id": "8fa802f0-5541-4c12-92e1-450efbcaef31",
    "branch_id": "76ba1a09-6443-410a-b328-3e4b3da2eef9",
    "shift_id": "4b689acd-9011-4478-9e5c-02cfb69b32c0",
    "transaction": {
      "reference_id": "CRSS-TXN-880927",
      "payment_method": "MobileMoney",
      "amount": 136000,
      "items": [
        {
          "product_id": "p-ret-1",
          "price": 68000,
          "qty": 2
        }
      ]
    }
  },
  "response_success": {
    "status": "APPROVED",
    "carss_ledger_hash": "sha256:d8a57e33dc1b993358df8a2f4da...",
    "ledger_index": 2908,
    "timestamp": "2026-06-09T07:45:00Z"
  }
}`
    }
  },
  {
    id: 'chap-11',
    title: '11. UI/UX Architecture',
    subtitle: 'Afro-Centric High-Contrast Layout & Typography',
    content: `Our visual systems focus heavily on high-contrast environments and micro-feedbacks:
1. **The Warm Professional Palette:** Charcoal Canvas theme matched with terracotta reds and golden clay. This gives a grounding feeling of physical local retail, which increases digital trust.
2. **Typography Guidelines:** Clean, high-readability sans-serif fonts ("Inter" or "Outfit") for prices and SKU labels, and monospace formatting for reference numbers to avoid visual confusion on micro-displays.`
  },
  {
    id: 'chap-12',
    title: '12. Mobile Architecture',
    subtitle: 'Responsive density & slow network profiles',
    content: `Since 75%+ of owners run businesses on mobile devices with unreliable bandwidth, SS&S utilizes:
* **IndexedDB Store Caching:** All product catalogs are synchronized and stored in IndexedDB browser state. Sales are authorized offline, saving locally until a network reconnect triggers auto-sync to the CARSS ledger.
* **Component Density:** Dense lists with easy "tap targets" (min 48px) rather than spacing gaps, maximizing row indicators.`
  },
  {
    id: 'chap-13',
    title: '13. Security Architecture',
    subtitle: 'Strict Authentication, RLS & Ledger Hardening',
    content: `* **Row-Level Security (RLS):** Every SELECT, INSERT, or UPDATE statement automatically references the authenticated user's organization context.
* **Sensitive Ledger Signatures:** CARSS generates unique SHA-256 signatures for every transaction combining chronological invoice indices and merchant secrets. This completely deters cashiers from deleting or modifying sales logs retroactively.`
  },
  {
    id: 'chap-14',
    title: '14. Reporting Architecture',
    subtitle: 'Executive Decision Reporting Matrices',
    content: `Reports are stripped of technical jargon and structured directly around growth decisions:
* **The "Where is My Cash?" Report:** Breaks down earnings into raw collected Cash, Mobile Money balances, Card settlements, and Bank transfers.
* **Sales forecasting:** Recommends order sizes 2 weeks prior to stock-outs using simple 7-day trailing velocity analysis.
* **Expiry notifications:** Highlighted in red immediately upon loading the inventory.`
  },
  {
    id: 'chap-15',
    title: '15. Deployment Architecture',
    subtitle: 'Serverless Platform Scalability',
    content: `The complete cloud footprint runs serverless to ensure low latency and cost-efficiency:
* **Static Client & Workspace UI:** Deployed to Vercel/Cloudflare CDN, caching routes globally close to Lagos, Nairobi, and Johannesburg backbones.
* **Database & Auth Engines:** Supabase Cloud SQL Postgres with Auto-scaling and Row-level policies.
* **Calculations & Audit Sync:** Serverless Cloud Functions processing ledger writes with zero-latency queues.`
  },
  {
    id: 'chap-16',
    title: '16. MVP Scope Metrics',
    subtitle: 'Key Metrics for Initial Launch Stage',
    content: `* **Must-Haves:** Multi-tenant Business Creator, Dynamic Blueprint Seeding, Core POS terminal, Cashier Shift Ledger, Supplier debts tracking, Basic reports.
* **Should-Haves:** Bulk SKU imports via Excel, Automated WhatsApp receipting.
* **Could-Haves:** Direct Flutterwave/Paystack dynamic payment gateway triggers.`
  },
  {
    id: 'chap-17',
    title: '17. Phase 2 Roadmap',
    subtitle: 'Medium-Term Features & Customer Growth Channels',
    content: `1. **Universal Stock Transfer network:** Enable warehouse clients to dispatch stock to retail outlets with one-click route sheets.
2. **SMS Loyalty Campaigns:** Broadcast SMS discounts to top 100 spending customers directly from the dashboard.`
  },
  {
    id: 'chap-18',
    title: '18. Phase 3 Roadmap',
    subtitle: 'Long-Term Platform Ecosystem Expansion',
    content: `1. **SS&S Supply Hub:** Open a wholesale marketplace connecting MSMEs directly with consumer goods manufacturers, enabling automated B2B supply orders directly from low-stock triggers.`
  },
  {
    id: 'chap-19',
    title: '19. Risks & Mitigations',
    subtitle: 'Operating hurdles & practical safeguards',
    content: `* **Risk:** Cashiers colluding to sell offline stock and bypass digital systems.
  * **Mitigation:** Strict audit logs tracking physical shelf values against transaction counts. Daily shifts closure validations.
* **Risk:** Slow internet blocking credit authorizations.
  * **Mitigation:** Completely local offline offline-checkout queuing with automatic background synchronization.`
  },
  {
    id: 'chap-20',
    title: '20. Launch Readiness Checklist',
    subtitle: 'Final Release Validation Step-by-Step',
    content: `* [x] Verify multi-tenant PostgreSQL RLS policies.
* [x] Test creation flow for all 10 supported industry blueprints.
* [x] Audit shift reconciliation and float balances ledger calculations.
* [x] Check mobile-responsiveness on portrait screens.
* [x] Test invoice hash generation for counterfeit security.`
  }
];
