const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

const jobsFilePath = '../public/data/jobs.json';
const contactsFilePath = '../contacts.csv';
const applicationsFilePath = '../applications.csv';
const placedApplicationsFilePath = '../placed.csv';
const rejectedApplicationsFilePath = '../rejected.csv';

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '../public/resumes');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Helper function to read jobs from jobs.json
const readJobs = () => {
  const jobsData = fs.readFileSync(jobsFilePath);
  return JSON.parse(jobsData);
};

// Helper function to write jobs to jobs.json
const writeJobs = (jobs) => {
  fs.writeFileSync(jobsFilePath, JSON.stringify(jobs, null, 2));
};

// Helper function to read CSV files
const readCsv = (filePath) => {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const data = fs.readFileSync(filePath, 'utf8');
  const lines = data.trim().split('\n');
  const result = [];
  for (const line of lines) {
    result.push(line.split(','));
  }
  return result;
};

// Helper function to generate a 5-digit alphanumeric ID
const generateAlphanumericId = () => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Helper function to write CSV files
const writeCsv = (filePath, data) => {
  const csvContent = data.map(row => row.join(',')).join('\n');
  fs.writeFileSync(filePath, csvContent);
};

// Helper function to append to CSV files
const appendCsv = (filePath, data) => {
  const csvContent = data.join(',') + '\n';
  fs.appendFileSync(filePath, csvContent);
};


// API to get all jobs
app.get('/api/jobs', (req, res) => {
  const jobs = readJobs();
  res.json(jobs);
});

// API to get latest 3 jobs
app.get('/api/jobs/latest', (req, res) => {
  const jobs = readJobs();
  const latestJobs = jobs.slice(-3);
  res.json(latestJobs);
});

// API to get a single job by id
app.get('/api/jobs/:id', (req, res) => {
  const jobs = readJobs();
  const jobId = req.params.id;
  const job = jobs.find(j => j.id === jobId);
  if (job) {
    res.json(job);
  } else {
    res.status(404).json({ message: 'Job not found' });
  }
});

// API to add a new job
app.post('/api/jobs', (req, res) => {
  const jobs = readJobs();
  const newJob = {
    id: generateAlphanumericId(),
    ...req.body
  };
  jobs.push(newJob);
  writeJobs(jobs);
  res.status(201).json(newJob);
});

// API to delete a job
app.delete('/api/jobs/:id', (req, res) => {
  const jobs = readJobs();
  const jobId = req.params.id;
  const updatedJobs = jobs.filter(job => job.id !== jobId);
  writeJobs(updatedJobs);
  res.status(204).send();
});

// API to handle contact form submissions
app.post('/api/contact', (req, res) => {
  const { name, email, phone, service, message } = req.body;
  const csvLine = `${new Date().toISOString()},${name},${email},${phone},${service},${message}\n`;

  fs.appendFileSync(contactsFilePath, csvLine);

  res.status(200).json({ message: 'Contact form submitted successfully' });
});

// API to get all contact form submissions
app.get('/api/contacts', (req, res) => {
  const contacts = readCsv(contactsFilePath);
  res.json(contacts);
});

// API to get all job applications
app.get('/api/applications', (req, res) => {
  const applications = readCsv(applicationsFilePath);
  res.json(applications);
});

// API to update application status
app.put('/api/applications/:index/status', (req, res) => {
  const { index } = req.params;
  const { status } = req.body;
  let applications = readCsv(applicationsFilePath);

  if (applications[index]) {
    const [updatedApplication] = applications.splice(index, 1); // Remove from applications.csv
    updatedApplication[6] = status; // Update status

    if (status === 'Successfully Placed') {
      appendCsv(placedApplicationsFilePath, updatedApplication);
    } else if (status === 'Rejected') {
      appendCsv(rejectedApplicationsFilePath, updatedApplication);
    } else {
      // If status is neither placed nor rejected, keep it in applications.csv
      applications.splice(index, 0, updatedApplication); // Re-insert if not moved
    }
    writeCsv(applicationsFilePath, applications);
    res.status(200).json({ message: 'Status updated successfully' });
  } else {
    res.status(404).json({ message: 'Application not found' });
  }
});

// API to get all placed applications
app.get('/api/placed-applications', (req, res) => {
  const placedApplications = readCsv(placedApplicationsFilePath);
  res.json(placedApplications);
});

// API to get all rejected applications
app.get('/api/rejected-applications', (req, res) => {
  const rejectedApplications = readCsv(rejectedApplicationsFilePath);
  res.json(rejectedApplications);
});

// Analytics API: Get contact submissions by service
app.get('/api/analytics/contacts-by-service', (req, res) => {
  const contacts = readCsv(contactsFilePath);
  const serviceCounts = {};
  for (const contact of contacts) {
    const service = contact[4]; // Assuming service is at index 4
    serviceCounts[service] = (serviceCounts[service] || 0) + 1;
  }
  const result = Object.keys(serviceCounts).map(service => ({
    name: service,
    value: serviceCounts[service]
  }));
  res.json(result);
});

// Analytics API: Get total job applications
app.get('/api/analytics/total-applications', (req, res) => {
  const applications = readCsv(applicationsFilePath);
  res.json({ total: applications.length });
});

// Analytics API: Get total jobs applied with trend
app.get('/api/analytics/total-jobs-applied-trend', (req, res) => {
  const applications = readCsv(applicationsFilePath);
  const trendData = {};

  applications.forEach(app => {
    const timestamp = app[0];
    const date = new Date(timestamp);
    const monthYear = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
    trendData[monthYear] = (trendData[monthYear] || 0) + 1;
  });

  const result = Object.keys(trendData).sort().map(monthYear => ({
    month: monthYear,
    count: trendData[monthYear]
  }));
  res.json(result);
});

// Analytics API: Get total placements done
app.get('/api/analytics/total-placements-done', (req, res) => {
  const placedApplications = readCsv(placedApplicationsFilePath);
  res.json({ total: placedApplications.length });
});

// Analytics API: Get total rejections
app.get('/api/analytics/total-rejection', (req, res) => {
  const rejectedApplications = readCsv(rejectedApplicationsFilePath);
  res.json({ total: rejectedApplications.length });
});

// Analytics API: Get placement success rate
app.get('/api/analytics/placement-success-rate', (req, res) => {
  const applications = readCsv(applicationsFilePath);
  const placedApplications = readCsv(placedApplicationsFilePath);
  const totalApplications = applications.length + placedApplications.length + readCsv(rejectedApplicationsFilePath).length; // Total applications from all files
  const totalPlacements = placedApplications.length;
  const successRate = totalApplications > 0 ? (totalPlacements / totalApplications) * 100 : 0;
  res.json({ rate: successRate.toFixed(2) });
});

// Analytics API: Get top companies hiring
app.get('/api/analytics/top-companies-hiring', (req, res) => {
  const jobs = readJobs();
  const companyCounts = {};
  jobs.forEach(job => {
    companyCounts[job.company] = (companyCounts[job.company] || 0) + 1;
  });
  const result = Object.keys(companyCounts).map(company => ({
    name: company,
    value: companyCounts[company]
  })).sort((a, b) => b.value - a.value);
  res.json(result);
});

// Analytics API: Get job categories/industries applied
app.get('/api/analytics/job-categories-applied', (req, res) => {
  const jobs = readJobs();
  const industryCounts = {};
  jobs.forEach(job => {
    industryCounts[job.industry] = (industryCounts[job.industry] || 0) + 1;
  });
  const result = Object.keys(industryCounts).map(industry => ({
    name: industry,
    value: industryCounts[industry]
  })).sort((a, b) => b.value - a.value);
  res.json(result);
});


// API to handle job applications
app.post('/api/apply', upload.single('resume'), (req, res) => {
  const { name, email, phone, jobId } = req.body;
  const resumePath = req.file.path;
  const csvLine = `${new Date().toISOString()},${jobId},${name},${email},${phone},${resumePath},Lead\n`; // Default status is Lead

  fs.appendFileSync(applicationsFilePath, csvLine);

  res.status(200).json({ message: 'Application submitted successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});