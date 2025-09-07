import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface ServiceData {
  name: string;
  value: number;
}

interface TrendData {
  month: string;
  count: number;
}

interface CompanyData {
  name: string;
  value: number;
}

interface IndustryData {
  name: string;
  value: number;
}

interface ApplicationPlacementData {
  name: string;
  value: number;
}

interface PlacementOverviewData {
  name: string;
  applications: number;
  placements: number;
  rejection: number;
}

const AnalyticsDashboard: React.FC = () => {
  const [contactServiceData, setContactServiceData] = useState<ServiceData[]>([]);
  const [totalApplications, setTotalApplications] = useState(0);
  const [totalJobsAppliedTrend, setTotalJobsAppliedTrend] = useState<TrendData[]>([]);
  const [totalPlacementsDone, setTotalPlacementsDone] = useState(0);
  const [totalRejection, setTotalRejection] = useState(0);
  const [placementSuccessRate, setPlacementSuccessRate] = useState(0);
  const [placementOverviewData, setPlacementOverviewData] = useState<PlacementOverviewData[]>([]);
  const [jobCategoriesApplied, setJobCategoriesApplied] = useState<IndustryData[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3001/api/analytics/contacts-by-service').then((response) => {
      setContactServiceData(response.data);
    });

    axios.get('http://localhost:3001/api/analytics/total-jobs-applied-trend').then((response) => {
      setTotalJobsAppliedTrend(response.data);
    });

    axios.get('http://localhost:3001/api/analytics/placement-success-rate').then((response) => {
      setPlacementSuccessRate(response.data.rate);
    });

    Promise.all([
      axios.get('http://localhost:3001/api/analytics/total-applications'),
      axios.get('http://localhost:3001/api/analytics/total-placements-done'),
      axios.get('http://localhost:3001/api/analytics/total-rejection')
    ]).then(([applicationsResponse, placementsResponse, rejectionResponse]) => {
      const applications = applicationsResponse.data.total;
      const placements = placementsResponse.data.total;
      const rejection = rejectionResponse.data.total;
      setTotalApplications(applications);
      setTotalPlacementsDone(placements);
      setTotalRejection(rejection);
      const data = [
        { name: 'Overview', applications: applications, placements: placements, rejection: rejection },
      ];
      console.log('Placement Overview Data:', data);
      setPlacementOverviewData(data);
    });

    

    axios.get('http://localhost:3001/api/analytics/job-categories-applied').then((response) => {
      setJobCategoriesApplied(response.data);
    });
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Analytics Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Contact Submissions by Service */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Contact Submissions by Service</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={contactServiceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Placement Overview */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Placement Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={placementOverviewData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" type="category" />
              <YAxis type="number" />
              <Tooltip />
              <Legend />
              <Bar dataKey="applications" fill="#800080" name="Total Applications" barSize={20} />
              <Bar dataKey="placements" fill="#008000" name="Total Placements" barSize={20} />
              <Bar dataKey="rejection" fill="#FF0000" name="Total Rejection" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        

        

        

        

        {/* Total Jobs Applied (with trend) */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Total Jobs Applied (Trend)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={totalJobsAppliedTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        

        

        

        

        {/* Placement Success Rate */}
        <div className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold mb-4">Placement Success Rate</h3>
          <p className="text-5xl font-bold text-purple-600">{placementSuccessRate}%</p>
        </div>

        

        {/* Job Categories/Industries Applied */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Job Categories/Industries Applied</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={jobCategoriesApplied}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
