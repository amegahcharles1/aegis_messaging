
# Aegis - Secure Messaging App

A professional, real-time, End-to-End Encrypted (E2EE) messaging application built with React Native (Expo) and Node.js.

## Tech Stack
*   **Frontend:** React Native (Expo), TypeScript
*   **Backend:** Node.js, Express, Socket.io
*   **Security:** Hybrid Encryption (RSA-2048 + AES-256) via `node-forge`
*   **Database:** MongoDB (Server - optional), SQLite (Client - local storage)

## Prerequisites
*   Node.js (v18+)
*   npm
*   Expo Go app on your phone (for testing)

## Installation

### 1. Setup Backend (Server)
```bash
cd server
npm install
```

### 2. Setup Frontend (Client)
```bash
cd client
npm install
```

## Running the App

### Step 1: Start the Server
You need to know your computer's local IP address to allow the phone to connect.
*   **Windows:** `ipconfig` (Look for IPv4 Address, e.g., `192.168.1.5`)
*   **Mac/Linux:** `ifconfig`

Open `client/screens/ChatScreen.tsx` and update the `SERVER_URL` constant:
```typescript
const SERVER_URL = 'http://YOUR_LOCAL_IP:3000';
```

Then start the server:
```bash
cd server
npm start
```

### Step 2: Start the Client
```bash
cd client
npx expo start
```
*   Scan the QR code with your phone (using Expo Go or Camera).
*   Or press `a` to run on Android Emulator / `i` for iOS Simulator.

## How to Test Secure Messaging
1.  Open the app on **Device A** (e.g., Phone). Enter username `Alice`.
2.  Open the app on **Device B** (e.g., Simulator). Enter username `Bob`.
3.  On Alice's device, type `Bob` in the top input field to initiate a secure session.
4.  Send a message.
5.  Check the Server console logs: You will see **encrypted** gibberish, confirming the server cannot read the message.
6.  Check Bob's device: You will see the decrypted message.

## Troubleshooting

### PowerShell Errors
If you see an error like `File ... npm.ps1 cannot be loaded because running scripts is disabled`, it is due to Windows Security policies.

**Option 1 (Recommended): Use the provided Batch Scripts**
We have included `.bat` files to run the app without using the terminal commands directly.
1.  Go to the `server` folder and double-click `start_server.bat`.
2.  Go to the `client` folder and double-click `start_client.bat`.

**Option 2: Fix PowerShell Policy**
Open PowerShell as Administrator and run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Type `Y` and press Enter. Then try running the npm commands again.

## Security Architecture
Aegis uses a **Blind Relay** architecture.
1.  **Key Exchange:** On signup, clients generate RSA keys and publish the Public Key.
2.  **Encryption:** Messages are encrypted with a fresh AES session key.
3.  **Key Encapsulation:** The AES key is encrypted with the recipient's RSA Public Key.
4.  **Transport:** The server relays the encrypted bundle without access to the private keys.
