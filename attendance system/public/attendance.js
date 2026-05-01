/*window.onload = () => {
  fetch('/api/attendance')
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector('#attendanceTable tbody');
      data.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${entry.id}</td>
          <td>${entry.name}</td> 
          <td>${entry.email}</td>
          <td>${entry.member_id}</td>
          <td>${entry.date}</td>
         `;
        tbody.appendChild(row);
      });
    })
    .catch(err => {
      console.error("Error fetching attendance data:", err);
      alert("Failed to load attendance records.");
    });
};*/

// Configuration - Change this if your backend runs on a different port
const BACKEND_URL = window.location.hostname === '127.0.0.1' && window.location.port === '5502' 
    ? 'http://localhost:3000' 
    : '';

// Fetch and display attendance records
function loadAttendance() {
    console.log('Loading attendance data...');
    const url = BACKEND_URL + '/api/attendance';
    console.log('Fetching from:', url);
    
    fetch(url)
        .then(res => {
            console.log('Response status:', res.status);
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            return res.json();
        })
        .then(data => {
            console.log('Attendance data received:', data);
            const tableBody = document.getElementById('attendanceTableBody');
            if (!tableBody) {
                console.error('Table body element not found!');
                return;
            }
            
            tableBody.innerHTML = '';
            
            if (data.length === 0) {
                const tr = document.createElement('tr');
                tr.innerHTML = '<td colspan="5" style="text-align: center; padding: 20px;">No attendance records found</td>';
                tableBody.appendChild(tr);
                return;
            }
            
            data.forEach((row, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                  <td>${index + 1}</td>
                  <td>${row.name || 'N/A'}</td>
                  <td>${row.membership_number || 'N/A'}</td>
                  <td>${row.date || 'N/A'}</td>
                `;
                tableBody.appendChild(tr);
            });
        })
        .catch(err => {
            console.error('Error loading attendance:', err);
            const tableBody = document.getElementById('attendanceTableBody');
            if (tableBody) {
                tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: red; padding: 20px;">Error loading data: ${err.message}</td></tr>`;
            }
        });
}

// Mark attendance
function markAttendance(name, membershipNumber) {
    console.log('Marking attendance for:', name, membershipNumber);
    
    // Clear previous form inputs
    document.getElementById('nameInput').value = '';
    document.getElementById('membershipNumberInput').value = '';
    
    const url = BACKEND_URL + '/mark';
    console.log('Posting to:', url);
    
    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, membershipNumber: membershipNumber })
    })
    .then(async res => {
        if (!res.ok) {
            const errorData = await res.json();
            const errorMsg = errorData.error || 'Unknown error occurred';
            alert(errorMsg);
            throw new Error(errorMsg);
        }
        return res.json();
    })
    .then(data => {
        const successMsg = data.message || 'Attendance marked successfully!';
        alert(successMsg);
        loadAttendance(); // Reload the table
    })
    .catch(err => {
        console.error('Error marking attendance:', err);
        alert('Error marking attendance: ' + err.message);
    });
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up event listeners...');
    
    const markBtn = document.getElementById('markBtn');
    const nameInput = document.getElementById('nameInput');
    const membershipNumberInput = document.getElementById('membershipNumberInput');
    
    if (markBtn && nameInput && membershipNumberInput) {
        console.log('All form elements found, adding event listeners...');
        
        // Add click event to mark attendance button
        markBtn.addEventListener('click', () => {
            const name = nameInput.value.trim();
            const membershipNumber = membershipNumberInput.value.trim();
            
            if (!name || !membershipNumber) {
                alert('Please enter both Name and your Membership Number!');
                return;
            }
            
            markAttendance(name, membershipNumber);
        });
        
        // Add enter key support for form inputs
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                membershipNumberInput.focus();
            }
        });
        
        membershipNumberInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                markBtn.click();
            }
        });
        
        console.log('Event listeners added successfully');
    } else {
        console.error('Some form elements not found:', {
            markBtn: !!markBtn,
            nameInput: !!nameInput,
            membershipNumberInput: !!membershipNumberInput
        });
    }
    
    // Load attendance data immediately
    console.log('Loading initial attendance data...');
    loadAttendance();
});

// Fallback: Load attendance when page loads
window.addEventListener('load', () => {
    console.log('Window loaded, checking if attendance already loaded...');
    const tableBody = document.getElementById('attendanceTableBody');
    if (tableBody && tableBody.children.length === 0) {
        console.log('Table is empty, loading attendance data...');
        loadAttendance();
    }
});
