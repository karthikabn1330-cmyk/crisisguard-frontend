import { useCrisisData } from '../store/MockFirebaseContext';
import { Activity, Building, ShieldCheck, XCircle, CheckCircle2 } from 'lucide-react';

const AdminDashboard = () => {
  const { organizations, approveOrganization, rejectOrganization, alerts } = useCrisisData();

  const pendingOrgs = organizations.filter(o => o.status === 'PENDING');
  const approvedOrgs = organizations.filter(o => o.status === 'APPROVED');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Admin Headquarters</h1>
        <p className="text-slate-400 mt-1">Manage system authorities and approve organizational access.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
         {/* Pending Approvals */}
         <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-500" /> Pending Authorities
            </h2>
            {pendingOrgs.length === 0 ? (
              <p className="text-slate-500 bg-[#161b22] p-4 rounded-xl border border-slate-800">No pending requests.</p>
            ) : (
              <div className="space-y-3">
                {pendingOrgs.map(org => (
                  <div key={org.id} className="bg-[#161b22] p-5 rounded-xl border border-amber-500/30 flex justify-between items-center shadow-lg">
                    <div>
                      <h3 className="font-bold text-slate-200">{org.name}</h3>
                      <p className="text-xs text-amber-500 uppercase tracking-wide mt-1">{org.type} Request</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => approveOrganization(org.id)} className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors border border-emerald-500/20" title='Approve'>
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                      <button onClick={() => rejectOrganization(org.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors border border-red-500/20" title='Reject'>
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
         </div>

         {/* Approved Organizations */}
         <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Building className="w-5 h-5 text-indigo-400" /> Approved Authorities
            </h2>
            <div className="bg-[#161b22] border border-slate-800 rounded-xl overflow-hidden shadow-lg">
              <div className="p-4 bg-[#0d1117] border-b border-slate-800 font-medium text-slate-400 text-sm grid grid-cols-3">
                 <div className="col-span-2">Organization</div>
                 <div>Type</div>
              </div>
              <ul className="divide-y divide-slate-800/50">
                 {approvedOrgs.map(org => (
                   <li key={org.id} className="p-4 grid grid-cols-3 items-center hover:bg-slate-800/20">
                     <span className="col-span-2 font-medium text-slate-200">{org.name}</span>
                     <span className="text-xs bg-indigo-500/10 text-indigo-400 py-1 px-2 border border-indigo-500/20 rounded-md w-max uppercase tracking-wider">{org.type}</span>
                   </li>
                 ))}
                 {approvedOrgs.length === 0 && <li className="p-4 text-slate-500">No approved organizations yet.</li>}
              </ul>
            </div>
         </div>
      </div>

      <div className="pt-6 border-t border-slate-800 mt-8">
         <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
           <Activity className="w-5 h-5 text-rose-500" /> System-Wide Incident Activity
         </h2>
         <div className="grid grid-cols-3 gap-4">
           <div className="bg-[#161b22] p-6 rounded-xl border border-slate-800 shadow-md text-center">
              <div className="text-4xl font-extrabold text-white mb-1">{alerts.length}</div>
              <div className="text-slate-400 text-sm">Total Alerts</div>
           </div>
           <div className="bg-[#161b22] p-6 rounded-xl border border-rose-500/30 shadow-md text-center">
              <div className="text-4xl font-extrabold text-rose-400 mb-1">{alerts.filter(a => a.severity === 'CRITICAL').length}</div>
              <div className="text-slate-400 text-sm">Critical Events</div>
           </div>
           <div className="bg-[#161b22] p-6 rounded-xl border border-emerald-500/30 shadow-md text-center">
              <div className="text-4xl font-extrabold text-emerald-400 mb-1">{alerts.filter(a => a.status === 'RESOLVED').length}</div>
              <div className="text-slate-400 text-sm">Resolved Safely</div>
           </div>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
