import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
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

const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', resume: '' });

  useEffect(() => {
    axios.get(`http://localhost:3001/api/jobs/${id}`).then((response) => {
      setJob(response.data);
    });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, resume: e.target.files[0].name });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formDataWithFile = new FormData();
    formDataWithFile.append('name', formData.name);
    formDataWithFile.append('email', formData.email);
    formDataWithFile.append('phone', formData.phone);
    formDataWithFile.append('jobId', id || '');
    const resumeInput = document.getElementById('resume') as HTMLInputElement;
    if (resumeInput && resumeInput.files) {
      formDataWithFile.append('resume', resumeInput.files[0]);
    }

    axios.post('http://localhost:3001/api/apply', formDataWithFile, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
      .then(response => {
        alert('Application submitted successfully!');
        setFormData({ name: '', email: '', phone: '', resume: '' });
      })
      .catch(error => console.error('Error submitting application:', error));
  };

  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">{job.title}</h1>
          <p className="text-xl text-gray-600 mb-4">{job.company} - {job.location}</p>
          <p className="text-gray-700">{job.description}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Apply for this position</h2>
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
            </div>
            <div className="mb-4">
              <label htmlFor="phone" className="block text-gray-700 font-bold mb-2">Phone</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="mb-4">
              <label htmlFor="resume" className="block text-gray-700 font-bold mb-2">Resume</label>
              <input type="file" id="resume" name="resume" onChange={handleFileChange} className="w-full px-3 py-2 border rounded-lg" required />
            </div>
            <div className="text-center">
              <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700">Submit Application</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
