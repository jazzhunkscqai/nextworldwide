import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Placements from './pages/Placements';
import Admissions from './pages/Admissions';
import Jobs from './pages/Jobs';
import Contact from './pages/Contact';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import PlacedApplications from './pages/admin/components/PlacedApplications';
import RejectedApplications from './pages/admin/components/RejectedApplications';

import JobDetail from './pages/JobDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="placements" element={<Placements />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="jobs/:id" element={<JobDetail />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/placed-applications" element={<PlacedApplications />} />
        <Route path="/admin/rejected-applications" element={<RejectedApplications />} />
      </Routes>
    </Router>
  );
}

export default App;
