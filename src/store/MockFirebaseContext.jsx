import { createContext, useContext, useState } from 'react';

const CrisisContext = createContext();

export const CrisisProvider = ({ children }) => {
  // --- AUTHENTICATION STATE ---
  const [user, setUser] = useState(null); 

  // --- REACT STATE DATABASE (Hybrid Cache) ---
  // We initialize these as empty arrays. They act as a local cache so the UI stays lightning fast
  // while data syncs in the background with your real MongoDB backend!
  const [organizations, setOrganizations] = useState([]);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  
  // Derived active staff for authorities to assign tasks to
  const staff = registeredUsers.filter(u => u.role === 'volunteer');

  const [alerts, setAlerts] = useState([]);

  const [broadcast, setBroadcast] = useState(null);

  // --- ACTIONS ---
  
  const registerUser = (role, details) => {
    // details contains email/phone, password, name, address, etc.
    const newUser = { id: Date.now().toString(), role, ...details };

    // --- REAL BACKEND CONNECTION ---
    // This sends the data to your Render cloud to trigger DB storage and the Nodemailer emails!
    fetch('https://crisisguard-backend.onrender.com/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role, ...details })
    }).catch(err => console.log('Backend sync pending...', err));

    if (role === 'authority') {
      const newOrg = { 
        id: `org_${Date.now()}`, 
        name: details.orgName, 
        type: details.orgType, 
        status: 'PENDING', 
        address: details.orgAddress, 
        incharge: details.inchargeName 
      };
      setOrganizations(prev => [...prev, newOrg]);
      newUser.orgId = newOrg.id;
    }

    setRegisteredUsers(prev => [...prev, newUser]);
    return true; // return success
  };

  // Login checking against registeredUsers
  const login = (role, identifier, password) => {
    if (role === 'admin') {
      if (identifier === 'admin' && password === 'admin123') {
        setUser({ id: 'admin_sys', role: 'admin', name: 'System Administrator', email: 'admin@crisisguard.ai' });
        return { success: true };
      }
      return { success: false, error: 'Invalid admin credentials' };
    }

    const foundUser = registeredUsers.find(u => 
      u.role === role && 
      (u.email === identifier || u.phone === identifier) && 
      u.password === password
    );

    if (foundUser) {
      return { success: true, userPending: foundUser };
    } else {
      return { success: false, error: 'Invalid identifier or password' };
    }
  };

  const commitLogin = (userData) => setUser(userData);

  const updateUserProfile = (updatedData) => {
    // Only allow specific non-immutable fields
    const { name, address, currentLocation, jobProfile, orgName, orgAddress, orgLocation, inchargeName } = updatedData;
    
    setRegisteredUsers(prev => prev.map(u => {
       if (u.id === user.id) {
          const newObj = { ...u };
          if(name) newObj.name = name;
          if(address) newObj.address = address;
          if(currentLocation) newObj.currentLocation = currentLocation;
          if(jobProfile) newObj.jobProfile = jobProfile;
          if(orgName) newObj.orgName = orgName;
          if(orgAddress) newObj.orgAddress = orgAddress;
          if(orgLocation) newObj.orgLocation = orgLocation;
          if(inchargeName) newObj.inchargeName = inchargeName;
          
          setUser(newObj); // update current session
          return newObj;
       }
       return u;
    }));
  };

  const logout = () => setUser(null);

  // Admin Actions
  const approveOrganization = (orgId) => {
    setOrganizations(prev => prev.map(o => o.id === orgId ? { ...o, status: 'APPROVED' } : o));
  };
  const rejectOrganization = (orgId) => {
    setOrganizations(prev => prev.filter(o => o.id !== orgId));
  };

  // Authority Actions
  const assignStaffToAlert = (alertId, staffId) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, assignedStaffId: staffId, status: 'STAFF_ASSIGNED' } : a));
  };

  // Guest Actions
  const classifySeverity = (desc) => {
    const t = desc.toLowerCase();
    if (t.includes('bleed') || t.includes('heart') || t.includes('fire')) return 'CRITICAL';
    if (t.includes('pain') || t.includes('security') || t.includes('stuck')) return 'HIGH';
    return 'MEDIUM';
  };

  const addAlert = (orgId, type, description, location) => {
    const tempId = Date.now().toString();

    // --- REAL BACKEND CONNECTION (GOOGLE GEMINI AI) ---
    // This securely pings your Render server to trigger the Gemini AI Analysis 
    fetch('https://crisisguard-backend.onrender.com/api/sos', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ guestId: user?.id || 'unknown', description, location })
    })
    .then(res => res.json())
    .then(data => {
       // Automatically update the UI array directly with Google's Intelligence insights
       if(data?.aiAnalysis) {
          setAlerts(currentList => currentList.map(a => 
             a.id === tempId ? { 
                ...a, 
                severity: data.aiAnalysis.severity, 
                description: `${a.description} [AI Advice: ${data.aiAnalysis.advice}]` 
             } : a
          ));
       }
    })
    .catch(err => console.log('AI sync pending...', err));

    const newAlert = {
      id: tempId,
      guestId: user?.id || 'unknown',
      orgId,
      type,
      description,
      location,
      severity: classifySeverity(description),
      status: 'PENDING',
      assignedStaffId: null,
      timestamp: Date.now()
    };
    
    // Increment SOS click count for user if registered
    if (user?.id) {
       setRegisteredUsers(prev => prev.map(u => 
         u.id === user.id ? { ...u, sosClickCount: (u.sosClickCount || 0) + 1 } : u
       ));
    }
    
    setAlerts(prev => [newAlert, ...prev]);
    return newAlert;
  };

  const cancelAlert = (alertId) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'CANCELLED' } : a));
  };

  // Volunteer/Staff Actions
  const markAlertResolved = (alertId) => {
    setAlerts(prev => {
      const alert = prev.find(a => a.id === alertId);
      if (alert && alert.assignedStaffId) {
         // Calculate efficiency and paycheck
         const timeTakenMinutes = Math.max(1, Math.floor((Date.now() - alert.timestamp) / 60000));
         const basePayRate = 500; // Rs.500 base per issue
         
         setRegisteredUsers(users => users.map(u => {
           if (u.id === alert.assignedStaffId) {
             const updatedHelped = (u.peopleHelped || 0) + 1;
             const updatedTime = (u.totalResponseTimeMinutes || 0) + timeTakenMinutes;
             const newPaycheck = (u.estimatedPaycheck || 0) + basePayRate;
             
             return { 
               ...u, 
               peopleHelped: updatedHelped,
               totalResponseTimeMinutes: updatedTime,
               estimatedPaycheck: newPaycheck
             };
           }
           return u;
         }));
      }
      return prev.map(a => a.id === alertId ? { ...a, status: 'RESOLVED', resolvedAt: Date.now() } : a);
    });
  };

  const sendBroadcast = (msg) => {
    setBroadcast(msg);
    setTimeout(() => setBroadcast(null), 10000);
  };

  return (
    <CrisisContext.Provider value={{
      user, login, commitLogin, logout, registerUser, updateUserProfile,
      organizations, approveOrganization, rejectOrganization,
      staff, registeredUsers,
      alerts, addAlert, assignStaffToAlert, markAlertResolved, cancelAlert,
      broadcast, sendBroadcast
    }}>
      {children}
    </CrisisContext.Provider>
  );
};

export const useCrisisData = () => useContext(CrisisContext);
