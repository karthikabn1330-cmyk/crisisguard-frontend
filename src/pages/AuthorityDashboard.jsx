import { useCrisisData } from '../store/MockFirebaseContext';
import { Users, AlertCircle, Clock, MapPin } from 'lucide-react';

const AuthorityDashboard = () => {
  const { user, staff, alerts, assignStaffToAlert, organizations } = useCrisisData();

  // Authority only views staff/alerts scoped to their Org ID.
  const myStaff = staff.filter(s => s.orgId === user.orgId);
  const myAlerts = alerts.filter(a => a.orgId === user.orgId);
  
  const pendingAlerts = myAlerts.filter(a => a.status === 'PENDING').sort((a,b) => b.timestamp - a.timestamp);
  const activeAlerts = myAlerts.filter(a => a.status === 'STAFF_ASSIGNED');
  
  const myOrg = organizations.find(o => o.id === user.orgId);

  if (myOrg?.status === 'PENDING') {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center space-y-4">
         <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center border-2 border-amber-500">
           <Clock className="w-8 h-8" />
         </div>
         <h1 className="text-2xl font-bold">Registration Pending</h1>
         <p className="text-slate-400 max-w-md">Your organization <strong>{myOrg.name}</strong> is awaiting approval from the System Admin. Check back shortly.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-400">{myOrg?.name || 'Authority'} Dashboard</h1>
        <p className="text-slate-400 mt-1">Manage unit deployments and active staff assignments.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
         {/* Manage Staff Panel */}
         <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" /> Active Staff Roster
            </h2>
            
            <div className="bg-[#161b22] rounded-xl border border-slate-800 overflow-hidden divide-y divide-slate-800/50">
               {myStaff.length === 0 && <div className="p-4 text-sm text-slate-500 italic">No registered staff yet. Have your staff create an account and select this organization.</div>}
               {myStaff.map(s => {
                 const avgTime = s.peopleHelped ? (s.totalResponseTimeMinutes / s.peopleHelped).toFixed(1) : 0;
                 return (
                 <div key={s.id} className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-slate-200">{s.name}</div>
                        <div className="text-xs text-slate-500">{s.jobProfile || s.role}</div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                    </div>

                    <div className="bg-[#0d1117] p-3 rounded-lg border border-slate-700/50 grid grid-cols-3 gap-2 text-center text-xs">
                       <div>
                         <div className="text-slate-500 font-bold uppercase">Helped</div>
                         <div className="text-emerald-400 font-bold text-sm mt-1">{s.peopleHelped || 0}</div>
                       </div>
                       <div>
                         <div className="text-slate-500 font-bold uppercase">Avg Time</div>
                         <div className="text-indigo-400 font-bold text-sm mt-1">{avgTime}m</div>
                       </div>
                       <div>
                         <div className="text-slate-500 font-bold uppercase">Paycheck</div>
                         <div className="text-amber-400 font-bold text-sm mt-1">₹{s.estimatedPaycheck || 0}</div>
                       </div>
                    </div>
                    
                    {s.estimatedPaycheck > 0 && (
                      <button 
                        onClick={() => alert(`Paycheck of Rs.${s.estimatedPaycheck} Approved for ${s.name}!`)} 
                        className="w-full bg-slate-800 hover:bg-emerald-600/30 hover:border-emerald-500 text-slate-400 hover:text-emerald-400 border border-slate-700 transition-colors py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest mt-1"
                      >
                        Approve Pay
                      </button>
                    )}
                 </div>
               )})}
            </div>
         </div>

         {/* Alert Dispatch Board */}
         <div className="md:col-span-2 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
               <AlertCircle className="w-5 h-5 text-rose-500" /> Dispatch Control
            </h2>

            {/* Pending Dispatch */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">Awaiting Assignment</h3>
              {pendingAlerts.length === 0 ? <p className="text-sm text-slate-500 italic">No pending alerts.</p> : null}
              {pendingAlerts.map(alert => (
                <div key={alert.id} className="bg-[#161b22] border-l-4 border-rose-500 rounded-r-xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-rose-500/10 text-rose-400 text-[10px] font-black tracking-widest px-2 py-0.5 rounded border border-rose-500/20">{alert.severity}</span>
                      <span className="text-sm text-slate-400 font-mono">#{alert.id.slice(-5)}</span>
                    </div>
                    <p className="font-bold text-slate-200 text-lg">{alert.description}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3"/> {alert.location}</p>
                  </div>
                  <div className="shrink-0 flex gap-2">
                    <select 
                      className="bg-[#0d1117] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none"
                      onChange={(e) => {
                         if(e.target.value) assignStaffToAlert(alert.id, e.target.value);
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>Deploy Staff...</option>
                      {myStaff.map(s => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {/* Active Operations */}
            <div className="space-y-3 mt-8">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">Active Operations</h3>
               {activeAlerts.length === 0 ? <p className="text-sm text-slate-500 italic">No ongoing operations.</p> : null}
               {activeAlerts.map(alert => {
                 const assignedTo = myStaff.find(s => s.id === alert.assignedStaffId);
                 return (
                  <div key={alert.id} className="bg-[#161b22] border border-indigo-500/30 rounded-xl p-5 shadow-md flex justify-between items-center bg-gradient-to-r from-indigo-500/5 to-transparent">
                    <div>
                      <p className="font-medium text-slate-300 text-sm">{alert.description}</p>
                      <p className="text-xs text-indigo-400 mt-1 font-bold">DEPLOYED: {assignedTo?.name}</p>
                    </div>
                    <div className="animate-pulse flex items-center gap-2 text-xs font-bold text-indigo-400 border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 rounded-full">
                       IN PROGRESS
                    </div>
                  </div>
                 );
               })}
            </div>
         </div>
      </div>
    </div>
  );
};

export default AuthorityDashboard;
