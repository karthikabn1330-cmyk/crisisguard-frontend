import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Users, RadioTower, Shield } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const links = [
    { name: 'Guest SOS', path: '/guest', icon: <RadioTower className="w-4 h-4" /> },
    { name: 'Volunteer', path: '/volunteer', icon: <Users className="w-4 h-4" /> },
    { name: 'Authority', path: '/authority', icon: <Shield className="w-4 h-4" /> },
    { name: 'Admin HQ', path: '/admin', icon: <ShieldAlert className="w-4 h-4" /> },
  ];

  return (
    <nav className="border-b border-slate-800 bg-[#161b22]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-6xl h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-rose-500 font-bold text-xl tracking-tight">
          <ShieldAlert className="w-7 h-7" />
          <span>CrisisGuard<span className="text-slate-100">.AI</span></span>
        </div>
        
        <div className="hidden md:flex gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
          {links.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive 
                  ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.4)]' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
