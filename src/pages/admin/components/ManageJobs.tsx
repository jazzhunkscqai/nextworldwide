import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  type: string;
  industry: string;
}

const ManageJobs: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [newJob, setNewJob] = useState({ title: '', company: '', location: '', description: '', type: '', industry: '' });

  useEffect(() => {
    axios.get('http://localhost:3001/api/jobs').then((response) => {
      setJobs(response.data);
    });
  }, []);

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('http://localhost:3001/api/jobs', newJob)
      .then(response => {
        setJobs([...jobs, response.data]);
        setNewJob({ title: '', company: '', location: '', description: '', type: '', industry: '' });
        alert('New job added successfully!');
      })
      .catch(error => console.error('Error adding job:', error));
  };

  const handleDeleteJob = (id: number) => {
    axios.delete(`http://localhost:3001/api/jobs/${id}`)
      .then(() => {
        setJobs(jobs.filter(job => job.id !== id));
        alert(`Job with id ${id} deleted successfully!`);
      })
      .catch(error => console.error('Error deleting job:', error));
  };

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold mb-4">Post a New Job</h2>
      <form onSubmit={handleAddJob} className="bg-white p-8 rounded-lg shadow-md grid grid-cols-2 gap-4">
        <input type="text" placeholder="Title" value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} className="px-3 py-2 border rounded-lg" required />
        <input type="text" placeholder="Company" value={newJob.company} onChange={(e) => setNewJob({ ...newJob, company: e.target.value })} className="px-3 py-2 border rounded-lg" required />
        <input type="text" placeholder="Location" value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })} className="px-3 py-2 border rounded-lg" required />
        <input type="text" placeholder="Type (e.g., Full-time)" value={newJob.type} onChange={(e) => setNewJob({ ...newJob, type: e.target.value })} className="px-3 py-2 border rounded-lg" required />
        <input type="text" placeholder="Industry (e.g., IT)" value={newJob.industry} onChange={(e) => setNewJob({ ...newJob, industry: e.target.value })} className="px-3 py-2 border rounded-lg" required />
        <textarea placeholder="Description" value={newJob.description} onChange={(e) => setNewJob({ ...newJob, description: e.target.value })} rows={4} className="col-span-2 px-3 py-2 border rounded-lg" required></textarea>
        <button type="submit" className="col-span-2 bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700">Post Job</button>
      </form>

      <h2 className="text-2xl font-bold mb-4">Manage Jobs</h2>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Title</th>
              <th className="text-left">Company</th>
              <th className="text-left">Location</th>
              <th className="text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>{job.title}</td>
                <td>{job.company}</td>
                <td>{job.location}</td>
                <td>
                  <button onClick={() => handleDeleteJob(job.id)} className="text-red-500 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageJobs;
