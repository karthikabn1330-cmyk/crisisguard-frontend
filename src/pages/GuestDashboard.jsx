import { useState, useEffect } from 'react';
import { useCrisisData } from '../store/MockFirebaseContext';
import { Navigation, MapPin, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';

const GuestDashboard = () => {
  const { user, addAlert, alerts, organizations, cancelAlert } = useCrisisData();
  const [activeAlertId, setActiveAlertId] = useState(null);
  
  // States for the SOS flow
  const [sosState, setSosState] = useState('IDLE'); // IDLE -> LOCATING -> SENT
  const [gps, setGps] = useState(null);

  const activeAlert = alerts.find(a => a.id === activeAlertId);
  const approvedOrgs = organizations.filter(o => o.status === 'APPROVED');

  const triggerSOS = () => {
    if (approvedOrgs.length === 0) {
      alert("No active authorities currently available to receive distress signals.");
      return;
    }

    setSosState('LOCATING');

    // Simulate GPS acquisition and hardware "Locating..."
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;
          setGps(coords);
          finalizeSOS(coords);
        },
        (error) => {
          // Fallback if blocked/fails
          const fallback = user?.currentLocation || user?.address || 'Current Known Area';
          setGps(fallback);
          finalizeSOS(fallback);
        },
        { timeout: 5000 }
      );
    } else {
      const fallback = user?.currentLocation || user?.address || 'Current Known Area';
      setGps(fallback);
      finalizeSOS(fallback);
    }
  };

  const finalizeSOS = (locationStr) => {
    setTimeout(() => {
      // Auto route to the 'nearest' org (random or first for demo)
      const nearestOrg = approvedOrgs[Math.floor(Math.random() * approvedOrgs.length)];
      
      const newAlert = addAlert(
        nearestOrg.id, 
        'Emergency', 
        `🚨 EMERGENCY SOS from ${user?.name || 'User'}. Immediate assistance required.`, 
        locationStr
      );
      
      setActiveAlertId(newAlert.id);
      setSosState('SENT');
    }, 1500); // 1.5s delay to show locating animation
  };

  const getStatusDisplay = (status) => {
    switch (status) {
      case 'PENDING': return { text: 'SMS Sent. Authorities Locating You.', color: 'text-amber-400', progress: 30 };
      case 'STAFF_ASSIGNED': return { text: 'Staff Dispatched & En Route', color: 'text-blue-400', progress: 65 };
      case 'RESOLVED': return { text: 'Assistance Complete. Stay Safe.', color: 'text-emerald-500', progress: 100 };
      default: return { text: 'Unknown Status', color: 'text-slate-400', progress: 0 };
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 flex flex-col items-center pt-8">
      
      <div className="text-center space-y-2 mb-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Emergency Assistance</h1>
        <p className="text-slate-400 max-w-sm mx-auto">Press the SOS button below to transmit your live location and alert nearby responders.</p>
      </div>

      {sosState === 'IDLE' && (
        <button 
          onClick={triggerSOS}
          className="relative group outline-none overflow-hidden rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
        >
          {/* Pulsing ring effects */}
          <div className="absolute inset-0 rounded-full bg-red-600 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
          <div className="absolute inset-0 rounded-full bg-rose-500 animate-ping opacity-20"></div>
          
          <div className="relative w-64 h-64 bg-gradient-to-br from-red-500 to-rose-700 rounded-full border-4 border-red-400/30 shadow-[0_0_50px_rgba(225,29,72,0.6)] flex flex-col items-center justify-center gap-3">
             <AlertTriangle className="w-20 h-20 text-white" />
             <span className="text-white font-black text-4xl tracking-widest drop-shadow-md">SOS</span>
          </div>
        </button>
      )}

      {sosState === 'LOCATING' && (
         <div className="w-64 h-64 rounded-full bg-[#161b22] border-2 border-indigo-500/50 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.3)] gap-4 animate-pulse">
            <Navigation className="w-12 h-12 text-indigo-400 animate-bounce" />
            <span className="text-indigo-400 font-bold uppercase tracking-widest text-sm">Targeting GPS...</span>
         </div>
      )}

      {sosState === 'SENT' && activeAlert && (
         <div className="w-full bg-[#161b22] border border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]"></div>
           
           <div className="text-center mb-8 space-y-4">
             <div className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
               <ShieldAlert className="w-10 h-10 text-rose-500" />
             </div>
             <div>
               <h2 className="text-2xl font-bold text-white mb-1">Distress Signal Active</h2>
               <p className="text-sm text-slate-400 flex items-center justify-center gap-1">
                 <MapPin className="w-4 h-4"/> Locking: {gps}
               </p>
             </div>
           </div>
           
           <div className="bg-[#0d1117] rounded-2xl p-6 border border-slate-700/50 space-y-6">
             {(() => {
                const statusInfo = getStatusDisplay(activeAlert.status);
                return (
                  <div className="space-y-6">
                    {activeAlert.status === 'CANCELLED' ? (
                       <div className="text-center font-bold text-slate-400 py-4">SOS Signal Cancelled by User.</div>
                    ) : (
                      <>
                        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r from-rose-500 via-amber-500 to-emerald-500 transition-all duration-1000`} 
                            style={{ width: `${statusInfo.progress}%` }}
                          ></div>
                        </div>
                        
                        <div className="flex flex-col items-center text-center gap-3">
                          <div className={`font-black text-xl ${statusInfo.color} flex items-center gap-2`}>
                            {activeAlert.status === 'RESOLVED' ? (
                               <CheckCircle2 className="w-6 h-6"/>
                            ) : (
                               <span className="relative flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-current"></span>
                               </span>
                            )}
                            {statusInfo.text}
                          </div>

                          {activeAlert.status !== 'RESOLVED' && (
                            <p className="text-sm text-slate-500">
                              Automated SMS and Data payload have been securely pushed to nearby active responders. Please stay calm.
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
             })()}
             
             {activeAlert.status !== 'RESOLVED' && activeAlert.status !== 'CANCELLED' && (
               <button 
                 onClick={() => {
                   cancelAlert(activeAlert.id);
                 }}
                 className="mt-6 w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors text-sm font-bold border border-slate-700"
               >
                 Cancel SOS (Mistake)
               </button>
             )}

             {activeAlert.status === 'CANCELLED' && (
               <button 
                 onClick={() => {
                   setSosState('IDLE');
                   setActiveAlertId(null);
                 }}
                 className="mt-6 w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors text-sm font-bold"
               >
                 Return to Dashboard
               </button>
             )}
           </div>
         </div>
      )}

      {user?.sosClickCount > 0 && sosState === 'IDLE' && (
         <div className="text-sm text-slate-500">
           Total SOS Triggers used from this account: <strong className="text-white">{user.sosClickCount}</strong>
         </div>
      )}
    </div>
  );
};

export default GuestDashboard;
