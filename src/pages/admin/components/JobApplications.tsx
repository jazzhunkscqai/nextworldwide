import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface JobApplication {
  timestamp: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  resumePath: string;
  status: string;
}

const JobApplications: React.FC = () => {
  const [jobApplications, setJobApplications] = useState<JobApplication[]>([]);
  const [selectedApplication, setSelectedApplication] = useState<JobApplication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:3001/api/applications').then((response) => {
      const parsedApplications = response.data.map((row: string[]) => ({
        timestamp: row[0],
        jobId: row[1],
        name: row[2],
        email: row[3],
        phone: row[4],
        resumePath: row[5],
        status: row[6] || 'Lead', // Default to 'Lead' if status is not present
      }));
      // Sort by timestamp (latest first)
      parsedApplications.sort((a: JobApplication, b: JobApplication) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setJobApplications(parsedApplications);
    });
  }, []);

  const handleStatusChange = (index: number, newStatus: string) => {
    axios.put(`http://localhost:3001/api/applications/${index}/status`, { status: newStatus })
      .then(() => {
        const updatedApplications = [...jobApplications];
        updatedApplications[index].status = newStatus;
        setJobApplications(updatedApplications);
        alert('Status updated successfully!');
      })
      .catch(error => console.error('Error updating status:', error));
  };

  const downloadCsv = (data: any[][], filename: string) => {
    const csvContent = data.map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewClick = (application: JobApplication) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedApplication(null);
  };

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold mb-4">Job Applications</h2>
      <button onClick={() => downloadCsv(jobApplications.map(a => Object.values(a)), 'job_applications.csv')} className="bg-green-600 text-white px-4 py-2 rounded-lg mb-4">Download CSV</button>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Job ID</th>
              <th className="text-left">Name</th>
              <th className="text-left">Email</th>
              <th className="text-left">Resume</th>
              <th className="text-left">Status</th>
              <th className="text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobApplications.map((application, index) => (
              <tr key={index}>
                <td>{application.jobId}</td>
                <td>{application.name}</td>
                <td>{application.email}</td>
                <td><a href={`http://localhost:3001/resumes/${application.resumePath.split('/').pop()}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Download</a></td>
                <td>
                  <select
                    value={application.status}
                    onChange={(e) => handleStatusChange(index, e.target.value)}
                    className="px-2 py-1 border rounded-lg"
                  >
                    <option value="Lead">Lead</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Successfully Placed">Successfully Placed</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => handleViewClick(application)} className="text-blue-600 hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && selectedApplication && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
            <h3 className="text-2xl font-bold mb-4">Application Details</h3>
            <p><strong>Job ID:</strong> {selectedApplication.jobId}</p>
            <p><strong>Name:</strong> {selectedApplication.name}</p>
            <p><strong>Email:</strong> {selectedApplication.email}</p>
            <p><strong>Phone:</strong> {selectedApplication.phone}</p>
            <p><strong>Resume:</strong> <a href={`http://localhost:3001/resumes/${selectedApplication.resumePath.split('/').pop()}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Download Resume</a></p>
            <p><strong>Status:</strong> {selectedApplication.status}</p>
            <button onClick={closeModal} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobApplications;