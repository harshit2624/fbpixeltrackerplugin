# How to Deploy Your Full-Stack App on Render

This guide will walk you through deploying your `fbpixeltracker` application to Render. Your project requires two services: a **Node.js Web Service** for the backend and a **React Static Site** for the frontend.

**IMPORTANT:** You must complete Step 1 *before* deploying. Your application will not work without these changes.

---

## Step 1: CRITICAL Code Changes

### A. Fix Backend CORS Issue

Your server currently only allows requests from `localhost`. You need to change this to allow requests from your future live frontend.

1.  **Open:** `server/index.js`
2.  **Replace** the line `origin: 'http://localhost:5173',`
3.  **With** this line: `origin: process.env.CLIENT_ORIGIN_URL,`

The final `cors` configuration should look like this:
```javascript
app.use(cors({
    origin: process.env.CLIENT_ORIGIN_URL, // This is the line you changed
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
}));
```
We will set the `CLIENT_ORIGIN_URL` environment variable in Render later.

### B. Fix Frontend API URL

Your frontend client always tries to connect to `localhost`. You need to change this to use a dynamic URL.

1.  **Open:** `client/src/services/api.js`
2.  **Replace** the line `baseURL: 'http://localhost:5001/api',`
3.  **With** this line: `baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api',`

The `axios` instance should now look like this:
```javascript
const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api', // This is the line you changed
    headers: {
        'Content-Type': 'application/json',
    },
});
```
We will set the `VITE_API_BASE_URL` environment variable in Render later.

**After making these changes, commit and push them to your GitHub repository.** Render deploys directly from GitHub.

---

## Step 2: Deploy the Backend (Web Service)

1.  Go to the [Render Dashboard](https://dashboard.render.com/) and click **New + > Web Service**.
2.  Connect your GitHub account and select your `fbpixeltrackerplugin` repository.
3.  Fill out the service details:
    *   **Name**: `fbpixel-server` (or any name you prefer).
    *   **Root Directory**: `server`
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node index.js`
4.  Click the **"Advanced"** button to add your environment variables. You must add the following:
    *   **Key**: `MONGO_URI`
        *   **Value**: `mongodb+srv://croscrowteam_db_user:mHQIEs8CZ07KHa9H@cluster0.bgucwmf.mongodb.net/`
    *   **Key**: `JWT_SECRET`
        *   **Value**: `your-jwt-secret` (It is highly recommended to change this to a new, long, random string)
    *   **Key**: `CLIENT_ORIGIN_URL`
        *   **Value**: We will fill this in after deploying the frontend. For now, you can use a placeholder like `https://example.com`.
5.  Click **"Create Web Service"**. Render will start building your backend.

After deployment, Render will give you a public URL for your backend (e.g., `https://fbpixel-server.onrender.com`). Copy this URL.

---

## Step 3: Deploy the Frontend (Static Site)

1.  Go to the [Render Dashboard](https://dashboard.render.com/) and click **New + > Static Site**.
2.  Select your `fbpixeltrackerplugin` repository again.
3.  Fill out the service details:
    *   **Name**: `fbpixel-client` (or any name you prefer).
    *   **Root Directory**: `client`
    *   **Build Command**: `npm install && npm run build`
    *   **Publish Directory**: `dist`
4.  Click the **"Advanced"** button to add an environment variable:
    *   **Key**: `VITE_API_BASE_URL`
    *   **Value**: Paste your backend URL from the previous step and add `/api` to the end (e.g., `https://fbpixel-server.onrender.com/api`).
5.  Click **"Create Static Site"**.

After deployment, Render will give you a public URL for your frontend (e.g., `https://fbpixel-client.onrender.com`). Copy this URL.

---

## Step 4: Final Configuration

1.  **Update Backend CORS:** Go back to your `fbpixel-server` settings in Render. Go to the **Environment** tab and update the `CLIENT_ORIGIN_URL` variable with the real URL of your frontend (e.g., `https://fbpixel-client.onrender.com`). This will trigger a new deploy.
2.  **Update Shopify Script:** The `fbpixeltracker.js` script that you are adding to Shopify needs to be updated. Change the `APP_URL` constant to your public backend URL (e.g., `https://fbpixel-server.onrender.com/api/events`).

Your application is now live and fully configured.
