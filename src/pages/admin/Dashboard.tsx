import React, { useState } from 'react';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ManageJobs from './components/ManageJobs';
import ContactSubmissions from './components/ContactSubmissions';
import JobApplications from './components/JobApplications';
import PlacedApplications from './components/PlacedApplications';
import RejectedApplications from './components/RejectedApplications';

const Dashboard: React.FC = () => {
  const [selectedMenuItem, setSelectedMenuItem] = useState('analytics');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (selectedMenuItem) {
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'manage-jobs':
        return <ManageJobs />;
      case 'contact-submissions':
        return <ContactSubmissions />;
      case 'job-applications':
        return <JobApplications />;
      case 'placed-applications':
        return <PlacedApplications />;
      case 'rejected-applications':
        return <RejectedApplications />;
      default:
        return <AnalyticsDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-200 ease-in-out bg-gray-800 text-white w-64 p-4 space-y-6`}>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <nav>
          <button onClick={() => { setSelectedMenuItem('analytics'); setIsSidebarOpen(false); }} className={`block w-full text-left py-2 px-4 rounded-lg ${selectedMenuItem === 'analytics' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>Analytics</button>
          <button onClick={() => { setSelectedMenuItem('manage-jobs'); setIsSidebarOpen(false); }} className={`block w-full text-left py-2 px-4 rounded-lg ${selectedMenuItem === 'manage-jobs' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>Manage Jobs</button>
          <button onClick={() => { setSelectedMenuItem('contact-submissions'); setIsSidebarOpen(false); }} className={`block w-full text-left py-2 px-4 rounded-lg ${selectedMenuItem === 'contact-submissions' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>Contact Submissions</button>
          <button onClick={() => { setSelectedMenuItem('job-applications'); setIsSidebarOpen(false); }} className={`block w-full text-left py-2 px-4 rounded-lg ${selectedMenuItem === 'job-applications' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>Job Applications</button>
          <button onClick={() => { setSelectedMenuItem('placed-applications'); setIsSidebarOpen(false); }} className={`block w-full text-left py-2 px-4 rounded-lg ${selectedMenuItem === 'placed-applications' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>Placed Applications</button>
          <button onClick={() => { setSelectedMenuItem('rejected-applications'); setIsSidebarOpen(false); }} className={`block w-full text-left py-2 px-4 rounded-lg ${selectedMenuItem === 'rejected-applications' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>Rejected Applications</button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar for Mobile */}
        <header className="flex items-center justify-between p-4 bg-white shadow-md md:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="text-gray-600 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
