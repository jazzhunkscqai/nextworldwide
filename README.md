# Next World

This is a website for a global consulting company that provides placements and admission services.

## How to Run

To run this application, you need to have two terminals open.

**Terminal 1: Run the Frontend (React App)**

```bash
npm run dev
```

This will start the frontend development server on `http://localhost:5173` (or another port if 5173 is busy).

**Terminal 2: Run the Backend (Express Server)**

```bash
cd server
node server.js
```

This will start the backend server on `http://localhost:3001`.

Now you can open your browser and navigate to the frontend URL to use the application.

## Admin Portal

The admin portal is located at `/admin/login`.

- **Username:** admin
- **Password:** password

## Data

- **Contact form submissions:** are stored in `contacts.csv` in the root directory.
- **Job applications:** are stored in `applications.csv` in the root directory.
- **Resumes:** are stored in `public/resumes`.