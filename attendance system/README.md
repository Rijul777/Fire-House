# Fire House Gym Attendance System

## Setup Instructions

### 1. Database Setup
1. Make sure MySQL is running on your system
2. Run the SQL script to create the database and table:
   ```bash
   mysql -u root -p < setup_database.sql
   ```
   Or manually execute the SQL commands in your MySQL client.

### 2. Environment Variables
Create a `.env` file in the attendance system directory:
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SESSION_SECRET=your_session_secret
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Server
```bash
npm start
```

The server will run on `http://localhost:3000`

## Features
- Mark attendance with name and membership number
- View all attendance records
- Google OAuth authentication (optional)
- MySQL database storage
- Responsive web interface

## Troubleshooting
- Check browser console for JavaScript errors
- Check server console for backend errors
- Ensure MySQL is running and accessible
- Verify database connection settings in `db2.js`

## Database Schema
The `attendance` table has the following structure:
- `id` - Auto-increment primary key
- `name` - Member's name
- `membership_number` - Member's membership number
- `email` - Member's email (optional)
- `date` - Date of attendance
- `time` - Time of attendance
- `created_at` - Timestamp when record was created
