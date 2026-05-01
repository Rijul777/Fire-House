window.onload = () => {
  fetch('/user')
    .then(res => res.json())
    .then(data => {
      if (data.user) {
        document.getElementById('auth').style.display = 'none';
        document.getElementById('mark-form').style.display = 'block';
        document.getElementById('user-info').innerText = `Welcome, ${data.user.displayName}`;
      }
    });

  // Add event listener for mark attendance button
  document.getElementById('markBtn').addEventListener('click', () => {
    const name = document.getElementById('nameInput').value.trim();
    const membershipNumber = document.getElementById('membershipNumberInput').value.trim();
    if (!name || !membershipNumber) return alert('Please enter both Name and your Membership Number!');
    markAttendance(name, membershipNumber);
  });
};

function markAttendance(name, membershipNumber) {
  fetch('/mark', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, membershipNumber })
  })
  .then(async res => {
    if (!res.ok) {
      const msg = await res.text();
      alert(msg);
      throw new Error(msg);
    }
    return res.text();
  })
  .then(msg => {
    alert(msg);
  })
  .catch(err => console.error('Error marking attendance:', err));
}

function logout() {
  window.location.href = '/logout';
}
