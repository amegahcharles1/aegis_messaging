# How to Deploy Aegis (So Friends Can Join)

Right now, your app runs on your **local network**. For friends in other houses to use it, you must deploy the **Server** to the cloud.

## Step 1: Push Code to GitHub
1.  Initialize Git in your project root:
    ```bash
    git init
    git add .
    git commit -m "Initial commit of Aegis"
    ```
2.  Create a new repository on GitHub (e.g., `aegis-messenger`).
3.  Link it and push:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/aegis-messenger.git
    git push -u origin master
    ```

## Step 2: Deploy the Server (Free)
We recommend **Render** or **Railway** for free Node.js hosting.

### Option A: Using Render.com
1.  Sign up at [render.com](https://render.com).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub repository.
4.  **Root Directory:** `server` (Important!)
5.  **Build Command:** `npm install && npm run build` (or just `npm install` if using ts-node directly)
6.  **Start Command:** `npm start`
7.  Click **Create Web Service**.
8.  Render will give you a URL like: `https://aegis-messenger.onrender.com`

## Step 3: Update the Client
Once your server is live, you need to tell the app to use the *online* server instead of your *local* computer.

1.  Open `client/screens/ChatScreen.tsx`.
2.  Change `SERVER_URL`:
    ```typescript
    // const SERVER_URL = 'http://192.168.0.128:3000'; // OLD LOCAL
    const SERVER_URL = 'https://aegis-messenger.onrender.com'; // NEW LIVE URL
    ```
3.  Publish your Client via Expo:
    ```bash
    cd client
    npx expo publish
    ```
    (Or just share the QR code if using Expo Go, but your friends need the new code).

## Summary
-   **Server:** Hosted on cloud (Render/Railway).
-   **Client:** Connects to the cloud URL.
