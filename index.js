import net from 'net';
import requestHandler from './requestHandler.js';

const PORT = 3000;

const server = net.createServer((socket) => {
    console.log('Client connected');

    socket.on('data', async (data) => {
        // handle incoming requests
        try {
            await requestHandler(data, socket);
        } catch (error) {
            socket.write(`-${error.message}\r\n`);
        }
    });

    socket.on('end', () => {
        console.log('Client disconnected');
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Server listening on port ${PORT}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Please free the port or try again with a different port.`);
    } else {
        console.error(`Server error: ${err}`);
    }
});
