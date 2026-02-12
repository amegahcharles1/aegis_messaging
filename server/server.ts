
import express from 'express';
import http from 'http';
import { Server, Socket } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for demo
        methods: ["GET", "POST"]
    }
});

// In-memory mappings
const users: { [username: string]: { socketId: string, publicKey: string } } = {};
const socketToUser: { [socketId: string]: string } = {};

// MongoDB Schema (Optional for this demo if we use in-memory, but good for persistence of keys)
// const UserSchema = new mongoose.Schema({
//     username: { type: String, required: true, unique: true },
//     publicKey: { type: String, required: true }
// });
// const User = mongoose.model('User', UserSchema);

// Connection
io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    // 1. User Joins / Registers
    socket.on('register', ({ username, publicKey }: { username: string, publicKey: string }) => {
        users[username] = { socketId: socket.id, publicKey };
        socketToUser[socket.id] = username;
        console.log(`User registered: ${username}`);

        // Notify others (optional, for finding users)
        socket.broadcast.emit('user_joined', { username });
    });

    // 2. Request User Public Key (to start chat)
    socket.on('get_public_key', ({ username }: { username: string }, callback: (key: string | null) => void) => {
        const user = users[username];
        if (user) {
            callback(user.publicKey);
        } else {
            callback(null);
        }
    });

    // 3. Private Message Relay (Blind Relay)
    // The server sees: sender, receiver, and an ENCRYPTED payload.
    // It DOES NOT see the message content.
    socket.on('private_message', ({ to, serializedEncryptedMessage }: { to: string, serializedEncryptedMessage: string }) => {
        const recipient = users[to];
        if (recipient) {
            io.to(recipient.socketId).emit('private_message', {
                from: socketToUser[socket.id],
                serializedEncryptedMessage // Forward opaque blob
            });
            console.log(`Relayed message from ${socketToUser[socket.id]} to ${to}`);
        } else {
            // Handle offline case (store in DB if implementing offline delivery)
            console.log(`User ${to} not online.`);
        }
    });

    socket.on('disconnect', () => {
        const username = socketToUser[socket.id];
        if (username) {
            delete users[username];
            delete socketToUser[socket.id];
            console.log(`User disconnected: ${username}`);
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
