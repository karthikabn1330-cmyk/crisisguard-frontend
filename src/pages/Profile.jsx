import { useState } from 'react';
import { useCrisisData } from '../store/MockFirebaseContext';
import { User, Mail, Phone, MapPin, Briefcase, Save, Building } from 'lucide-react';

const Profile = () => {
  const { user, updateUserProfile } = useCrisisData();
  const [success, setSuccess] = useState(false);

  // Editable fields
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState(user?.address || '');
  const [location, setLocation] = useState(user?.currentLocation || '');
  const [jobProfile, setJobProfile] = useState(user?.jobProfile || '');
  
  const [orgName, setOrgName] = useState(user?.orgName || '');
  const [orgAddress, setOrgAddress] = useState(user?.orgAddress || '');
  const [inchargeName, setInchargeName] = useState(user?.inchargeName || '');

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

  const handleUpdate = (e) => {
    e.preventDefault();
    updateUserProfile({ name, address, currentLocation: location, jobProfile, orgName, orgAddress, inchargeName });
    
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Profile Settings</h1>
        <p className="text-slate-400 mt-1">Manage your personal and organizational records.</p>
      </div>

      <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        {success && (
           <div className="absolute top-0 left-0 w-full bg-emerald-500 py-1 text-center font-bold text-white text-xs z-10 transition-all">
             ✓ Profile Updated Successfully!
           </div>
        )}
        
        <form onSubmit={handleUpdate} className="space-y-6 mt-4">
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><User className="w-4 h-4"/> Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><Mail className="w-4 h-4"/> Registered Identifier</label>
              <input disabled value={user?.email || user?.phone || 'Unknown'} className="w-full bg-[#0d1117]/50 border border-slate-700/20 rounded-xl px-4 py-2.5 outline-none text-slate-500 cursor-not-allowed" title="Identifiers cannot be changed." />
            </div>

            <div className="space-y-2 col-span-2 md:col-span-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><MapPin className="w-4 h-4"/> Home Address</label>
              <input value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" />
            </div>

            <div className="space-y-2 col-span-2 md:col-span-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><MapPin className="w-4 h-4"/> Current Area/Location</label>
              <div className="flex gap-2">
                 <input value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" placeholder="e.g. Area/Sector or GPS Pin" />
                 <button type="button" onClick={() => handleGPS(setLocation)} className="bg-indigo-600/20 text-indigo-400 border border-indigo-500 hover:bg-indigo-600 hover:text-white px-4 rounded-xl flex items-center justify-center transition-colors" title="Google Maps Auto-Detect">
                    <MapPin className="w-5 h-5"/>
                 </button>
              </div>
            </div>
          </div>

          {(user?.role === 'volunteer' || user?.role === 'authority') && (
            <>
              <hr className="border-slate-800" />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><Briefcase className="w-4 h-4"/> Job Profile/Title</label>
                  <input value={jobProfile} onChange={e => setJobProfile(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><Building className="w-4 h-4"/> Organization Name</label>
                  <input value={orgName} onChange={e => setOrgName(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" />
                </div>

                 <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><MapPin className="w-4 h-4"/> Organization Address</label>
                  <input value={orgAddress} onChange={e => setOrgAddress(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" />
                 </div>

                 {user?.role === 'authority' && (
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><User className="w-4 h-4"/> Facility Incharge</label>
                      <input value={inchargeName} onChange={e => setInchargeName(e.target.value)} className="w-full bg-[#0d1117] border border-slate-700/50 rounded-xl px-4 py-2.5 outline-none focus:border-indigo-500 text-slate-200" />
                    </div>
                 )}
              </div>
            </>
          )}

          <div className="pt-4 flex justify-end">
             <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-[0_4px_15px_rgba(79,70,229,0.2)] flex items-center gap-2">
               <Save className="w-4 h-4"/> Save Changes
             </button>
          </div>

        </form>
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

export default Profile;
