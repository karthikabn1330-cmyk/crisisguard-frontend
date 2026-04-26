import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useCrisisData } from '../store/MockFirebaseContext';
import { ShieldAlert, LogOut, Info, HelpCircle, User, Building, Activity, CheckSquare } from 'lucide-react';

const SidebarLayout = () => {
  const { user, logout } = useCrisisData();
  const [showAbout, setShowAbout] = useState(false);

  if (!user) return null; // Should redirect in App.jsx

  const getRoleLinks = () => {
    switch (user.role) {
      case 'admin':
        return [{ name: 'HQ Overview', path: '/dashboard', icon: <Activity className="w-5 h-5"/> }];
      case 'authority':
        return [{ name: 'Org Operations', path: '/dashboard', icon: <Building className="w-5 h-5"/> }];
      case 'volunteer':
        return [{ name: 'My Tasks', path: '/dashboard', icon: <CheckSquare className="w-5 h-5"/> }];
      case 'guest':
      default:
        return [{ name: 'Request Help', path: '/dashboard', icon: <Activity className="w-5 h-5"/> }];
    }
  };

  return (
    <div className="flex h-screen bg-[#0d1117] text-slate-100 font-sans overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-64 bg-[#161b22] border-r border-slate-800 flex flex-col justify-between shrink-0 shadow-xl z-20 relative text-sm">
        <div>
          {/* Brand */}
          <div className="h-16 flex items-center gap-2 px-6 text-rose-500 font-bold text-xl tracking-tight border-b border-slate-800">
            <ShieldAlert className="w-6 h-6" />
            <span>CrisisGuard<span className="text-slate-100">.AI</span></span>
          </div>

          {/* User Profile Info */}
          <div className="p-6 border-b border-slate-800/50 bg-slate-900/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 font-bold">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="overflow-hidden">
                <h3 className="font-bold text-slate-200 truncate">{user.name}</h3>
                <p className="text-xs text-indigo-400 uppercase tracking-widest font-semibold flex items-center gap-1 mt-0.5">
                  <User className="w-3 h-3"/> {user.role}
                </p>
              </div>
            </div>
            {user.role === 'admin' && (
              <div className="mt-4 text-xs text-slate-400 bg-slate-800 p-2 rounded-md border border-slate-700">
                System Admin - Manages Authorities
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Main Menu</div>
            {getRoleLinks().map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium
                  ${isActive ? 'bg-rose-600/10 text-rose-400 border border-rose-500/30 shadow-[0_0_10px_rgba(225,29,72,0.1)]' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}
                `}
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
            
            <NavLink
              to="/profile"
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium mt-1
                ${isActive ? 'bg-rose-600/10 text-rose-400 border border-rose-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}
              `}
            >
              <User className="w-5 h-5"/> Profile Settings
            </NavLink>
          </nav>
        </div>

        {/* Bottom Corner Options */}
        <div className="p-4 border-t border-slate-800 bg-[#0d1117]/50 space-y-1">
          <button onClick={() => setShowAbout(true)} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors text-sm font-medium">
            <Info className="w-4 h-4" /> About Us
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors text-sm font-medium">
            <HelpCircle className="w-4 h-4" /> Q & A
          </button>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 mt-2 rounded-lg text-red-400 hover:text-white hover:bg-red-600/20 transition-colors border border-transparent hover:border-red-500/30 text-sm font-bold"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative p-0 bg-[#0d1117]">
        <Outlet />
      </main>

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#161b22] border border-slate-700 p-8 rounded-2xl max-w-lg w-full shadow-2xl relative">
            <h2 className="text-2xl font-bold text-white mb-4">About CrisisGuard AI</h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              CrisisGuard uses a sophisticated AI prediction model trained on datasets spanning the past 10 years across India. 
              Our engine analyzes urban, rural, and village localities to assess complex environmental threats.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Our core objective is transparency: to help you check if an area you are traveling to is safe. 
              With an estimated 85-90% accuracy, this toolkit provides high-tier early warnings mapping out risk indices 
              in five distinct risk-level colors, aiding personal safety and governmental logistics alike.
            </p>
            <button 
              onClick={() => setShowAbout(false)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-6 rounded-lg float-right transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SidebarLayout;
