import { useState } from 'react';
import { useCrisisData } from '../store/MockFirebaseContext';
import { ShieldAlert, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  const { login, commitLogin } = useCrisisData();
  const [role, setRole] = useState('guest');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier || !password) return;

    const res = login(role, identifier, password);
    if (!res.success) {
      setError(res.error);
    } else {
      setSuccess(true);
      setTimeout(() => commitLogin(res.userPending), 2000);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0d1117] text-slate-100 flex flex-col items-center justify-center p-4">
         <div className="w-24 h-24 bg-indigo-500/20 rounded-full flex items-center justify-center animate-pulse mb-6 relative">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping"></div>
            <svg className="w-12 h-12 text-indigo-400 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
         </div>
         <h1 className="text-3xl font-bold mb-2">Successfully Logged In!</h1>
         <p className="text-slate-400">Loading your secure dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 flex flex-col">
        
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-rose-500 font-bold text-3xl tracking-tight mb-2">
            <ShieldAlert className="w-10 h-10" />
            <span>CrisisGuard<span className="text-slate-100">.AI</span></span>
          </div>
          <h2 className="text-xl font-medium text-slate-300">Sign in to your account</h2>
        </div>

        <div className="bg-[#161b22] border border-slate-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-indigo-500/5 rounded-bl-full blur-3xl -z-10"></div>
           
           <div className="grid grid-cols-3 gap-2 mb-6">
             <button type="button" onClick={() => setRole('guest')} className={`py-2 text-sm font-bold rounded-lg border transition-all ${role === 'guest' ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'border-slate-800 hover:bg-slate-800 text-slate-400'}`}>Guest</button>
             <button type="button" onClick={() => setRole('volunteer')} className={`py-2 text-sm font-bold rounded-lg border transition-all ${role === 'volunteer' ? 'bg-amber-600/20 border-amber-500 text-amber-400' : 'border-slate-800 hover:bg-slate-800 text-slate-400'}`}>Staff</button>
             <button type="button" onClick={() => setRole('authority')} className={`py-2 text-sm font-bold rounded-lg border transition-all ${role === 'authority' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' : 'border-slate-800 hover:bg-slate-800 text-slate-400'}`}>Authority</button>
           </div>

           {error && (
             <div className="mb-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-bold">
               <AlertTriangle className="w-4 h-4"/> {error}
             </div>
           )}

           <form onSubmit={handleSubmit} className="space-y-4">
             <div className="space-y-2">
               <label className="text-sm font-medium text-slate-400 block">Email or Phone NO.</label>
               <input 
                 required
                 value={identifier}
                 onChange={(e) => setIdentifier(e.target.value)}
                 className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-colors text-slate-200"
                 placeholder="Enter contact detail"
               />
             </div>

             <div className="space-y-2">
               <label className="text-sm font-medium text-slate-400 block">Password</label>
               <input 
                 required
                 type="password"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-colors text-slate-200"
                 placeholder="Enter password"
               />
             </div>

             <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_4px_15px_rgba(79,70,229,0.2)] mt-2">
               Sign In
             </button>
           </form>
           
           <div className="mt-6 text-center text-sm text-slate-400">
             Don't have an account? <Link to="/register" className="text-indigo-400 font-bold hover:underline">Register Here</Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
