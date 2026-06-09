import React, { useState, useEffect } from 'react';
import PublicWebsite from './components/PublicWebsite';
import BusinessCreationFlow from './components/BusinessCreationFlow';
import WorkspaceDashboard from './components/WorkspaceDashboard';
import ArchitectureCenter from './components/ArchitectureCenter';
import { Business, IndustryBlueprint } from './types';

type RoutingMode = 'marketing' | 'creation' | 'workspace' | 'docs';

export default function App() {
  const [routingMode, setRoutingMode] = useState<RoutingMode>('marketing');
  const [creationBlueprint, setCreationBlueprint] = useState<IndustryBlueprint | undefined>(undefined);
  const [registeredBusiness, setRegisteredBusiness] = useState<Business | null>(null);

  // Initialize and check for persistent session
  useEffect(() => {
    const cachedActiveBusiness = localStorage.getItem('sss_active_business');
    if (cachedActiveBusiness) {
      try {
        const parsed = JSON.parse(cachedActiveBusiness) as Business;
        setRegisteredBusiness(parsed);
        setRoutingMode('workspace');
      } catch (err) {
        console.error("Failed to parse persistent active business session data:", err);
      }
    }
  }, []);

  // Handler for successful business creation
  const handleBusinessCreated = (business: Business) => {
    setRegisteredBusiness(business);
    localStorage.setItem('sss_active_business', JSON.stringify(business));
    
    // Also save into organizations registry index list
    const orgsListRaw = localStorage.getItem('sss_organizations_list');
    const list = orgsListRaw ? JSON.parse(orgsListRaw) : [];
    localStorage.setItem('sss_organizations_list', JSON.stringify([...list, business]));

    setRoutingMode('workspace');
  };

  // Handler for logging out / disconnecting tenant context
  const handleTenantDisconnect = () => {
    localStorage.removeItem('sss_active_business');
    setRegisteredBusiness(null);
    setRoutingMode('marketing');
  };

  // Login route behavior
  const handleNavigateToLogin = () => {
    const listRaw = localStorage.getItem('sss_organizations_list');
    if (listRaw) {
      try {
        const list = JSON.parse(listRaw);
        if (list.length > 0) {
          // Log into first saved organization
          handleBusinessCreated(list[list.length - 1]);
          return;
        }
      } catch (err) {
        console.error(err);
      }
    }

    // Fallback: trigger creation flow if no persistent tenant databases exist
    alert("CARSS SECURE DISPATCH: No registered organization found on this device sandbox. Redirecting to Business Creation Wizard!");
    setCreationBlueprint('Retail');
    setRoutingMode('creation');
  };

  return (
    <>
      {routingMode === 'marketing' && (
        <PublicWebsite 
          onCreateBusinessTrigger={(blueprint) => {
            setCreationBlueprint(blueprint);
            setRoutingMode('creation');
          }}
          onNavigateToDocs={() => setRoutingMode('docs')}
          onNavigateToLogin={handleNavigateToLogin}
        />
      )}

      {routingMode === 'creation' && (
        <BusinessCreationFlow 
          initialIndustry={creationBlueprint}
          onBusinessCreated={handleBusinessCreated}
          onCancel={() => setRoutingMode('marketing')}
        />
      )}

      {routingMode === 'workspace' && registeredBusiness && (
        <WorkspaceDashboard 
          business={registeredBusiness}
          onLogout={handleTenantDisconnect}
          onNavigateToDocs={() => setRoutingMode('docs')}
        />
      )}

      {routingMode === 'docs' && (
        <ArchitectureCenter 
          onBack={() => {
            if (registeredBusiness) {
              setRoutingMode('workspace');
            } else {
              setRoutingMode('marketing');
            }
          }}
        />
      )}
    </>
  );
}
