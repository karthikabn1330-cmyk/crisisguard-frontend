import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CrisisProvider, useCrisisData } from './store/MockFirebaseContext';
import SidebarLayout from './components/SidebarLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';

import GuestDashboard from './pages/GuestDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import AuthorityDashboard from './pages/AuthorityDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';

const AppRouter = () => {
  const { user } = useCrisisData();

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </Router>
    );
  }

  // Dashboard routing based on role
  const getDashboard = () => {
    switch (user.role) {
      case 'admin': return <AdminDashboard />;
      case 'authority': return <AuthorityDashboard />;
      case 'volunteer': return <VolunteerDashboard />;
      case 'guest':
      default: return <GuestDashboard />;
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<SidebarLayout />}>
           <Route index element={<Navigate to="/dashboard" replace />} />
           <Route path="dashboard" element={getDashboard()} />
           <Route path="profile" element={<Profile />} />
           <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <CrisisProvider>
       <AppRouter />
    </CrisisProvider>
  );
}

export default App;
