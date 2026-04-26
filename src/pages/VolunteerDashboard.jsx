import { useCrisisData } from '../store/MockFirebaseContext';
import { BriefcaseMedical, CheckCircle2, MapPin } from 'lucide-react';

const VolunteerDashboard = () => {
  const { user, alerts, markAlertResolved } = useCrisisData();

  // Volunteer only sees tasks specifically assigned to them
  const myTasks = alerts.filter(a => a.assignedStaffId === user.orgId); // wait, role login sets orgId as their assigned staff ID?
  // Let me check my login logic: login(role, { name, orgId: selectedOrgId }) -> this means user.id is the volunteer ID, and user.orgId is the org they belong to.
  const assignedAlerts = alerts.filter(a => a.assignedStaffId === user.id);
  const activeTasks = assignedAlerts.filter(a => a.status === 'STAFF_ASSIGNED');
  const resolvedTasks = assignedAlerts.filter(a => a.status === 'RESOLVED').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Staff Assignments</h1>
        <p className="text-slate-400 mt-1">Hello, {user.name}. View your active directives below.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-6 shadow-lg md:col-span-2">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-6 border-b border-slate-800 pb-3">
               <BriefcaseMedical className="w-5 h-5 text-amber-500" /> Current Missions
            </h2>
            
            <div className="space-y-4">
               {activeTasks.length === 0 ? (
                 <div className="text-center py-10 opacity-60">
                   <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                   <p>No active tasks assigned to you right now.</p>
                 </div>
               ) : (
                 activeTasks.map(task => (
                   <div key={task.id} className="border border-amber-500/30 bg-amber-500/5 rounded-xl p-5 relative overflow-hidden group">
                     <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                     <div className="flex justify-between items-start gap-4">
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                             <span className="text-[10px] font-black tracking-widest uppercase bg-slate-800 px-2 py-0.5 rounded text-amber-400">{task.severity} Issue</span>
                             <span className="text-xs text-slate-500 font-mono">#{task.id.slice(-6)}</span>
                           </div>
                           <p className="text-lg font-bold text-slate-200 mt-2">{task.description}</p>
                           <div className="text-sm text-slate-400 mt-3 flex items-center gap-1">
                             <MapPin className="w-4 h-4 text-slate-500" /> {task.location}
                           </div>
                        </div>
                        <button 
                          onClick={() => markAlertResolved(task.id)}
                          className="shrink-0 bg-emerald-600 hover:bg-emerald-500 transition-colors text-white font-bold py-2 px-4 rounded-lg shadow-md border border-emerald-500/30 text-sm flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4"/> Mark Resolved
                        </button>
                     </div>
                   </div>
                 ))
               )}
            </div>
         </div>

         <div className="space-y-6">
            <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-6 shadow-lg text-center">
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Shift Completion</div>
              <div className="text-5xl font-extrabold text-emerald-400">{resolvedTasks}</div>
              <div className="text-slate-400 mt-1">Issues Resolved</div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
