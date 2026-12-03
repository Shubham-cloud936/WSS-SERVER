const { WebSocketServer } = require('ws');

// Render automatically assigns the PORT environment variable
const port = process.env.PORT || 8080;
const wss = new WebSocketServer({ port });

wss.on('connection', (ws) => {
  console.log('Client connected');
  ws.send('Connected to Render WSS Server!');

  ws.on('message', (data) => {
    console.log(`Received: ${data}`);
    // Echo the message back to the client
    ws.send(`Server echo: ${data}`);
  });

  ws.on('close', () => console.log('Client disconnected'));
});

console.log(`WebSocket server listening on port ${port}`);
