const { spawn } = require('child_process');
const http = require('http');

console.log('Starting MeetingMind Auto-Healing Tunnel Watchdog...');

let tunnelProcess = null;

function startTunnel() {
  console.log(`[${new Date().toISOString()}] Launching fresh Localtunnel daemon...`);
  
  tunnelProcess = spawn('npx', ['localtunnel', '--port', '3000'], {
    shell: true,
    stdio: 'pipe'
  });

  tunnelProcess.stdout.on('data', (data) => {
    const output = data.toString();
    console.log(`[TUNNEL OUTPUT]: ${output.trim()}`);
  });

  tunnelProcess.stderr.on('data', (data) => {
    console.error(`[TUNNEL LOG]: ${data.toString().trim()}`);
  });

  tunnelProcess.on('exit', (code) => {
    console.log(`[${new Date().toISOString()}] Tunnel exited with code ${code}. Auto-healing in 2 seconds...`);
    setTimeout(startTunnel, 2000);
  });
}

// Start auto-healing tunnel loop
startTunnel();
