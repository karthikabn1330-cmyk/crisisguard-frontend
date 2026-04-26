import { useState } from 'react';
import { useCrisisData } from '../store/MockFirebaseContext';
import { ShieldAlert, ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const { registerUser } = useCrisisData();
  const navigate = useNavigate();

  const [role, setRole] = useState('guest');
  const [success, setSuccess] = useState(false);
  
  // Shared fields
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState(''); 
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState('');
  
  // Staff/Org specific fields
  const [jobProfile, setJobProfile] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgAddress, setOrgAddress] = useState('');
  const [orgLocation, setOrgLocation] = useState('');
  const [orgType, setOrgType] = useState('Hospital');
  const [inchargeName, setInchargeName] = useState('');

  const [mapModal, setMapModal] = useState({ show: false, lat: 0, lng: 0, setter: null });

  const handleGPS = (setter) => {
    setter('Detecting GPS...');
    if ('geolocation' in navigator) {
       navigator.geolocation.getCurrentPosition(
          pos => {
             const lat = pos.coords.latitude;
             const lng = pos.coords.longitude;
             setMapModal({ show: true, lat, lng, setter });
             setter(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
          },
          err => {
             setter('GPS Detection Blocked');
             alert('Please allow location permissions in your browser to use GPS.');
          }
       );
    } else {
       setter('Location Unavailable');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let details = {
      name,
      email: identifier.includes('@') ? identifier : undefined,
      phone: !identifier.includes('@') ? identifier : undefined,
      password,
      address,
      currentLocation: location
    };

    if (role === 'volunteer') {
      details = { ...details, jobProfile, orgName, orgAddress, orgLocation };
    } else if (role === 'authority') {
      details = { ...details, orgName, orgType, inchargeName, jobProfile, orgAddress, orgLocation };
    }

    registerUser(role, details);
    
    // Show smooth success state
    setSuccess(true);
    setTimeout(() => navigate('/login'), 2500);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0d1117] text-slate-100 flex flex-col items-center justify-center p-4">
         <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center animate-bounce mb-6">
            <svg className="w-12 h-12 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
         </div>
         <h1 className="text-3xl font-bold mb-2">Registered Successfully!</h1>
         <p className="text-slate-400">Taking you to the login portal...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 flex flex-col items-center justify-center p-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-rose-500 font-bold text-3xl tracking-tight mb-2">
            <ShieldAlert className="w-10 h-10" />
            <span>CrisisGuard<span className="text-slate-100">.AI</span></span>
          </div>
          <h2 className="text-xl font-medium text-slate-300">Create a New Account</h2>
        </div>

        <div className="bg-[#161b22] border border-slate-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-indigo-500/5 rounded-bl-full blur-3xl -z-10"></div>
           
           <div className="grid grid-cols-3 gap-2 mb-8">
             <button type="button" onClick={() => setRole('guest')} className={`py-2 text-sm font-bold rounded-lg border transition-all ${role === 'guest' ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'border-slate-800 hover:bg-slate-800 text-slate-400'}`}>Guest/User</button>
             <button type="button" onClick={() => setRole('volunteer')} className={`py-2 text-sm font-bold rounded-lg border transition-all ${role === 'volunteer' ? 'bg-amber-600/20 border-amber-500 text-amber-400' : 'border-slate-800 hover:bg-slate-800 text-slate-400'}`}>Staff/Volunteer</button>
             <button type="button" onClick={() => setRole('authority')} className={`py-2 text-sm font-bold rounded-lg border transition-all ${role === 'authority' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' : 'border-slate-800 hover:bg-slate-800 text-slate-400'}`}>Authority</button>
           </div>

           <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2 col-span-2">
                 <label className="text-sm font-medium text-slate-400 block">Full Name</label>
                 <input required value={name} onChange={e => setName(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 text-slate-200" placeholder="John Doe" />
               </div>
               
               <div className="space-y-2 col-span-2">
                 <label className="text-sm font-medium text-slate-400 block">Account Identifier</label>
                 <input required value={identifier} onChange={e => setIdentifier(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 text-slate-200 placeholder:text-slate-600 placeholder:font-light" placeholder="phone no./ mail id" />
               </div>

               <div className="space-y-2 col-span-2">
                 <label className="text-sm font-medium text-slate-400 block">Password</label>
                 <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 text-slate-200" placeholder="Create a secure password" />
               </div>

               <div className="space-y-2 col-span-2">
                 <label className="text-sm font-medium text-slate-400 block">Home/Base Address</label>
                 <input required value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 text-slate-200" placeholder="Enter Full Address" />
               </div>

               <div className="col-span-2">
                 <label className="text-sm font-medium text-slate-400 block mb-2">Current Location</label>
                 <div className="flex gap-2">
                   <div className="relative flex-1">
                      <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <input required value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl pl-9 pr-4 py-3 outline-none focus:border-indigo-500 text-slate-200" placeholder="e.g. Area/Sector or GPS Pin" />
                   </div>
                   <button type="button" onClick={() => handleGPS(setLocation)} className="bg-indigo-600/20 text-indigo-400 border border-indigo-500 hover:bg-indigo-600 hover:text-white px-4 rounded-xl flex items-center justify-center transition-colors" title="Google Maps Auto-Detect">
                      <Navigation className="w-5 h-5"/>
                   </button>
                 </div>
               </div>
             </div>

             {(role === 'volunteer' || role === 'authority') && (
               <div className="mt-6 p-5 bg-[#0d1117] border border-slate-800 rounded-xl space-y-4">
                 <div className="text-xs font-bold text-slate-500 uppercase">{role === 'authority' ? 'Authority/Facility Registry' : 'Staff Assignment Details'}</div>
                 
                 <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-400 block">Your Job Profile / Role</label>
                   <input required value={jobProfile} onChange={e => setJobProfile(e.target.value)} className="w-full bg-[#161b22] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-amber-500 text-slate-200" placeholder="e.g. Manager, Registered Nurse, Security" />
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-400 block">Organization/Facility Name</label>
                   <input required value={orgName} onChange={e => setOrgName(e.target.value)} className="w-full bg-[#161b22] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-amber-500 text-slate-200" placeholder="e.g. City Central Hospital" />
                 </div>

                 {role === 'authority' && (
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <label className="text-sm font-medium text-slate-400 block">Facility Type</label>
                       <select required value={orgType} onChange={e => setOrgType(e.target.value)} className="w-full bg-[#161b22] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 text-slate-200">
                         <option value="Hospital">Hospital</option>
                         <option value="Hotel">Hotel</option>
                         <option value="Resort">Resort</option>
                         <option value="Restaurant">Restaurant</option>
                       </select>
                     </div>
                     <div className="space-y-2">
                       <label className="text-sm font-medium text-slate-400 block">Incharge Name</label>
                       <input required value={inchargeName} onChange={e => setInchargeName(e.target.value)} className="w-full bg-[#161b22] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 text-slate-200" placeholder="Director Name" />
                     </div>
                   </div>
                 )}

                 <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-400 block">Organization Full Address</label>
                   <input required value={orgAddress} onChange={e => setOrgAddress(e.target.value)} className="w-full bg-[#161b22] border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:border-amber-500 text-slate-200" placeholder="Organization Registered Address" />
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-medium text-slate-400 block mb-2">Organization Google Map Location</label>
                   <div className="flex gap-2">
                     <div className="relative flex-1">
                        <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                        <input required value={orgLocation} onChange={e => setOrgLocation(e.target.value)} className="w-full bg-[#161b22] border border-slate-700/50 rounded-xl pl-9 pr-4 py-3 outline-none focus:border-amber-500 text-slate-200" placeholder="Building Coordinates/Pin" />
                     </div>
                     <button type="button" onClick={() => handleGPS(setOrgLocation)} className="bg-amber-600/20 text-amber-500 border border-amber-500 hover:bg-amber-600 hover:text-white px-4 rounded-xl flex items-center justify-center transition-colors">
                        <Navigation className="w-5 h-5"/>
                     </button>
                   </div>
                 </div>

               </div>
             )}

             <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_4px_15px_rgba(79,70,229,0.2)] mt-6">
               Complete Registration & Upload
             </button>
           </form>
           
           <div className="mt-6 text-center">
             <Link to="/login" className="text-slate-400 text-sm font-bold hover:text-white flex items-center justify-center gap-1">
               <ArrowLeft className="w-4 h-4"/> Back to Login
             </Link>
           </div>
        </div>
      </div>

      {mapModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#161b22] border border-slate-700 p-6 rounded-2xl w-full max-w-2xl shadow-2xl relative">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <MapPin className="text-emerald-500 w-5 h-5"/> Live Location Linked
            </h2>
            <div className="w-full h-80 bg-slate-800 rounded-xl overflow-hidden mb-6 border border-slate-700">
               <iframe 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  loading="lazy" 
                  allowFullScreen 
                  src={`https://maps.google.com/maps?q=${mapModal.lat},${mapModal.lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
               ></iframe>
            </div>
            <div className="flex justify-end gap-3">
               <button type="button" onClick={() => setMapModal({ show: false, lat:0, lng:0, setter:null })} className="text-slate-400 hover:text-white px-4 py-2 font-bold transition-colors">
                 Cancel
               </button>
               <button type="button" onClick={() => { mapModal.setter(`Google Pin: ${mapModal.lat.toFixed(4)}, ${mapModal.lng.toFixed(4)}`); setMapModal({ show: false, lat:0, lng:0, setter:null }); }} className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold transition-colors shadow-[0_4px_15px_rgba(16,185,129,0.3)]">
                 Confirm Google Map Pin
               </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Register;
