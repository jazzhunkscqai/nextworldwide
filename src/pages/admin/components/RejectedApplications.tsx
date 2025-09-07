import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface RejectedApplication {
  timestamp: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  resumePath: string;
  status: string;
}

const RejectedApplications: React.FC = () => {
  const [rejectedApplications, setRejectedApplications] = useState<RejectedApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRejectedApplications = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/rejected-applications');
        // Assuming the CSV data is returned as an array of arrays, map it to the interface
        const formattedData: RejectedApplication[] = response.data.map((app: string[]) => ({
          timestamp: app[0],
          jobId: app[1],
          name: app[2],
          email: app[3],
          phone: app[4],
          resumePath: app[5],
          status: app[6],
        }));
        setRejectedApplications(formattedData);
      } catch (err) {
        setError('Failed to fetch rejected applications.');
        console.error('Error fetching rejected applications:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRejectedApplications();
  }, []);

  if (loading) {
    return <div className="container mx-auto px-4 py-16 text-center">Loading rejected applications...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-16 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Rejected Applications</h2>
      {rejectedApplications.length === 0 ? (
        <p className="text-center">No rejected applications found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Timestamp</th>
                <th className="py-3 px-4 text-left">Job ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Phone</th>
                <th className="py-3 px-4 text-left">Resume</th>
                <th className="py-3 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {rejectedApplications.map((app, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="py-3 px-4">{new Date(app.timestamp).toLocaleString()}</td>
                  <td className="py-3 px-4">{app.jobId}</td>
                  <td className="py-3 px-4">{app.name}</td>
                  <td className="py-3 px-4">{app.email}</td>
                  <td className="py-3 px-4">{app.phone}</td>
                  <td className="py-3 px-4">
                    <a href={`http://localhost:3001/${app.resumePath.replace(/\\/g, '/')}`} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                      View Resume
                  </a>
                </td><td className="py-3 px-4">{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RejectedApplications;