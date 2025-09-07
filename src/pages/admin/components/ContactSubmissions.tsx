import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface ContactSubmission {
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const ContactSubmissions: React.FC = () => {
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:3001/api/contacts').then((response) => {
      const parsedContacts = response.data.map((row: string[]) => ({
        timestamp: row[0],
        name: row[1],
        email: row[2],
        phone: row[3],
        service: row[4],
        message: row[5],
      }));
      // Sort by timestamp (latest first)
      parsedContacts.sort((a: ContactSubmission, b: ContactSubmission) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setContactSubmissions(parsedContacts);
    });
  }, []);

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

  const handleViewClick = (submission: ContactSubmission) => {
    setSelectedSubmission(submission);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSubmission(null);
  };

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold mb-4">Contact Form Submissions</h2>
      <button onClick={() => downloadCsv(contactSubmissions.map(c => Object.values(c)), 'contact_submissions.csv')} className="bg-green-600 text-white px-4 py-2 rounded-lg mb-4">Download CSV</button>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Name</th>
              <th className="text-left">Email</th>
              <th className="text-left">Service</th>
              <th className="text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contactSubmissions.map((submission, index) => (
              <tr key={index}>
                <td>{submission.name}</td>
                <td>{submission.email}</td>
                <td>{submission.service}</td>
                <td>
                  <button onClick={() => handleViewClick(submission)} className="text-blue-600 hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && selectedSubmission && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
            <h3 className="text-2xl font-bold mb-4">Submission Details</h3>
            <p><strong>Name:</strong> {selectedSubmission.name}</p>
            <p><strong>Email:</strong> {selectedSubmission.email}</p>
            <p><strong>Phone:</strong> {selectedSubmission.phone}</p>
            <p><strong>Service Interested In:</strong> {selectedSubmission.service}</p>
            <p><strong>Message:</strong> {selectedSubmission.message}</p>
            <button onClick={closeModal} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactSubmissions;

