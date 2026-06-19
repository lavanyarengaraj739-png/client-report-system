const { spawn } = require('child_process');
const child = spawn('node', ['server.js'], { detached: true, stdio: 'ignore' });
child.unref();
