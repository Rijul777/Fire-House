const db = require('./db2');

console.log('Testing database connection...');

// Test basic connection
db.query('SELECT 1 as test', (err, results) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        process.exit(1);
    }
    console.log('✅ Database connection successful');
    
    // Test if attendance table exists
    db.query('SHOW TABLES LIKE "attendance"', (err, results) => {
        if (err) {
            console.error('❌ Error checking tables:', err.message);
            return;
        }
        
        if (results.length === 0) {
            console.log('❌ Attendance table does not exist');
            console.log('Please run the setup_database.sql script first');
        } else {
            console.log('✅ Attendance table exists');
            
            // Check table structure
            db.query('DESCRIBE attendance', (err, results) => {
                if (err) {
                    console.error('❌ Error describing table:', err.message);
                    return;
                }
                console.log('📋 Table structure:');
                results.forEach(row => {
                    console.log(`  ${row.Field} - ${row.Type} ${row.Null === 'NO' ? 'NOT NULL' : ''} ${row.Key === 'PRI' ? 'PRIMARY KEY' : ''}`);
                });
                
                // Check if table has data
                db.query('SELECT COUNT(*) as count FROM attendance', (err, results) => {
                    if (err) {
                        console.error('❌ Error counting records:', err.message);
                        return;
                    }
                    console.log(`📊 Table has ${results[0].count} records`);
                    
                    if (results[0].count > 0) {
                        // Show sample data
                        db.query('SELECT * FROM attendance LIMIT 3', (err, results) => {
                            if (err) {
                                console.error('❌ Error fetching sample data:', err.message);
                                return;
                            }
                            console.log('📝 Sample data:');
                            results.forEach(row => {
                                console.log(`  ${row.name} (${row.membership_number}) - ${row.date} at ${row.time}`);
                            });
                        });
                    }
                });
            });
        }
    });
});

// Close connection after 5 seconds
setTimeout(() => {
    console.log('Closing database connection...');
    db.end();
    process.exit(0);
}, 5000);
