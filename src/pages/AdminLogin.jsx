import { useState } from 'react';
import { useCrisisData } from '../store/MockFirebaseContext';
import { ShieldAlert, Lock, AlertTriangle } from 'lucide-react';

const AdminLogin = () => {
  const { login } = useCrisisData();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      login('admin', { name: 'System Administrator', email: 'admin@crisisguard.ai' });
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-rose-500 font-bold text-3xl tracking-tight mb-2">
            <ShieldAlert className="w-10 h-10" />
            <span>CrisisGuard<span className="text-slate-100">.AI</span></span>
          </div>
          <h2 className="text-xl font-medium text-slate-300">System Administrator Portal</h2>
        </div>

        <div className="bg-[#161b22] border-t-4 border-rose-500 p-8 rounded-b-2xl shadow-2xl space-y-6">
           {error && (
             <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-bold">
               <AlertTriangle className="w-4 h-4"/> {error}
             </div>
           )}
           
           <form onSubmit={handleSubmit} className="space-y-5">
             <div className="space-y-2">
               <label className="text-sm font-medium text-slate-400 block">System Username</label>
               <input 
                 required
                 value={username}
                 onChange={(e) => setUsername(e.target.value)}
                 className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-rose-500 transition-colors text-slate-200"
                 placeholder="Enter username"
               />
             </div>

             <div className="space-y-2">
               <label className="text-sm font-medium text-slate-400 block">Secure Password</label>
               <input 
                 required
                 type="password"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-rose-500 transition-colors text-slate-200"
                 placeholder="Enter password"
               />
             </div>

             <button type="submit" className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_4px_15px_rgba(225,29,72,0.2)] hover:shadow-[0_4px_25px_rgba(225,29,72,0.3)] mt-4 flex justify-center items-center gap-2">
               <Lock className="w-4 h-4" /> Authenticate
             </button>
           </form>
           
           <div className="pt-4 border-t border-slate-800 text-center">
             <p className="text-xs text-slate-500">Hint: admin / admin123</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
