const { PeerServer } = require('peer');
const port = Number(process.env.PORT) || 9000;

PeerServer({
  port,
  path: '/',            // clients connect to /peerjs?key=peerjs
  key: 'peerjs',
  proxied: true,        // required behind Render/Railway proxies
  allow_discovery: false,
  corsOptions: { origin: true }
});

console.log('StreetHoops matchmaking server running on port ' + port);
