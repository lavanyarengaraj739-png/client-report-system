const axios = require('axios');
async function test() {
  try {
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', { email: 'client@gmail.com', password: 'client' });
    const token = loginRes.data.token;
    
    const reportsRes = await axios.get('http://localhost:5000/api/reports/myreports', { headers: { Authorization: 'Bearer ' + token } });
    if(reportsRes.data.length === 0) return console.log('No reports to test');
    
    const reportId = reportsRes.data[0]._id;
    
    try {
      await axios.put('http://localhost:5000/api/reports/' + reportId, { title: 'Test', description: 'Test', category: 'General' }, { headers: { Authorization: 'Bearer ' + token } });
      console.log('Update success');
    } catch(e) {
      console.error('Update failed:', e.response ? e.response.data : e.message);
    }
  } catch(err) {
    console.error('Setup failed', err.message);
  }
}
test();
