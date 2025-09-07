import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  type: string;
  industry: string;
}

const Jobs: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [locationFilter, setLocationFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001/api/jobs').then((response) => {
      setJobs(response.data);
      setFilteredJobs(response.data);
    });
  }, []);

  useEffect(() => {
    let filtered = jobs;

    if (locationFilter) {
      filtered = filtered.filter(job => job.location.toLowerCase().includes(locationFilter.toLowerCase()));
    }

    if (industryFilter) {
      filtered = filtered.filter(job => job.industry.toLowerCase() === industryFilter.toLowerCase());
    }

    if (typeFilter) {
      filtered = filtered.filter(job => job.type.toLowerCase() === typeFilter.toLowerCase());
    }

    setFilteredJobs(filtered);
  }, [locationFilter, industryFilter, typeFilter, jobs]);

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">Job Openings</h1>

      <div className="flex justify-center space-x-4 mb-8">
        <input
          type="text"
          placeholder="Location"
          className="px-4 py-2 border rounded-lg"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
        <select
          className="px-4 py-2 border rounded-lg"
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
        >
          <option value="">All Industries</option>
          <option value="IT">IT</option>
          <option value="Marketing">Marketing</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Finance">Finance</option>
        </select>
        <select
          className="px-4 py-2 border rounded-lg"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredJobs.map(job => (
          <div key={job.id} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">{job.title}</h2>
            <p className="text-gray-600 mb-2">{job.company} - {job.location}</p>
            <p className="text-gray-700 mb-4">{job.description}</p>
            <Link to={`/jobs/${job.id}`} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Apply Now</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;
