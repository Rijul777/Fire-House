-- Create the gym database if it doesn't exist
CREATE DATABASE IF NOT EXISTS gym;
USE gym;

-- Create the attendance table
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    membership_number VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    date DATE NOT NULL,
    time TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some sample data for testing
INSERT INTO attendance (name, membership_number, email, date, time) VALUES
('John Doe', 'MEM001', 'john@example.com', CURDATE(), CURTIME()),
('Jane Smith', 'MEM002', 'jane@example.com', CURDATE(), CURTIME()),
('Mike Johnson', 'MEM003', 'mike@example.com', CURDATE(), CURTIME());

-- Show the table structure
DESCRIBE attendance;

-- Show sample data
SELECT * FROM attendance;
