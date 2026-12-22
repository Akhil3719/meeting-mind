const http = require('http');
const https = require('https');

console.log('Starting MeetingMind Keep-Alive Ping Service...');

function pingUrls() {
  http.get('http://localhost:3000', (res) => {
    console.log(`[${new Date().toISOString()}] Local Server Ping: Status ${res.statusCode}`);
  }).on('error', (err) => {
    console.error(`Local Ping Error: ${err.message}`);
  });

  https.get('https://meetingmind-app-prod.loca.lt', {
    headers: { 'Bypass-Tunnel-Remainder': 'true', 'User-Agent': 'Mozilla/5.0' }
  }, (res) => {
    console.log(`[${new Date().toISOString()}] Localtunnel Ping: Status ${res.statusCode}`);
  }).on('error', (err) => {
    console.error(`Localtunnel Ping Error: ${err.message}`);
  });
}

// Ping every 15 seconds continuously
setInterval(pingUrls, 15000);
pingUrls();
