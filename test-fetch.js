async function test() {
  try {
    const loginRes = await fetch('http://localhost:5000/api/auth/login', { 
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client@gmail.com', password: 'client' }) 
    });
    const loginData = await loginRes.json();
    const token = loginData.token;
    
    const reportsRes = await fetch('http://localhost:5000/api/reports/myreports', { headers: { Authorization: 'Bearer ' + token } });
    const reportsData = await reportsRes.json();
    if(reportsData.length === 0) return console.log('No reports to test');
    
    const reportId = reportsData[0]._id;
    
    const updateRes = await fetch('http://localhost:5000/api/reports/' + reportId, { 
      method: 'PUT',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Test Fetch', description: 'Test', category: 'General' })
    });
    
    if (updateRes.ok) {
        console.log('Update success');
    } else {
        const errorData = await updateRes.text();
        console.error('Update failed. Status:', updateRes.status, 'Body:', errorData);
    }
  } catch(err) {
    console.error('Setup failed', err.message);
  }
}
test();
