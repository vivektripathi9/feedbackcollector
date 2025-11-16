# Backend API - Feedback Collector

Backend API server for the feedback collector landing page. Handles form submissions, saves to MongoDB, and sends email notifications.

## 📁 Project Structure

```
backend/
├── server.js          # Main Express server
├── package.json       # Dependencies
├── routes/
│   └── form.js       # Form submission route
├── models/
│   └── Lead.js       # MongoDB Lead model
├── .env.example      # Environment variables template
└── README.md         # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cp .env.example .env
```

Then edit `.env` with your actual values:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/feedback_collector
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CLIENT_EMAIL=client@example.com
```

### 3. Run the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📋 Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/feedback_collector` |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_SECURE` | Use SSL/TLS | `false` |
| `SMTP_USER` | Email username | `your-email@gmail.com` |
| `SMTP_PASS` | Email app password | `your-app-password` |
| `CLIENT_EMAIL` | Email to receive form submissions | `client@example.com` |

## 🔌 API Endpoints

### POST `/submit`
Submit a lead form.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "phoneNumber": "1234567890",
  "email": "john@example.com",
  "message": "I'm interested in your services"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Form submitted successfully"
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "errors": [...],
  "message": "Error message"
}
```

### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Backend API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🚂 Deploy to Railway

### Step 1: Prepare Your Code

1. **Push to GitHub:**
   ```bash
   git init
   git add backend/
   git commit -m "Backend API"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

### Step 2: Deploy on Railway

1. **Sign up/Login:**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project:**
   - Click **"New Project"**
   - Select **"Deploy from GitHub repo"**
   - Choose your repository

3. **Configure Service:**
   - Railway will auto-detect Node.js
   - Set **Root Directory:** `backend`
   - Railway will run `npm install` and `npm start` automatically

4. **Add MongoDB:**
   - Click **"+ New"** → **"Database"** → **"MongoDB"**
   - Railway will create a MongoDB instance
   - Copy the connection string

5. **Add Environment Variables:**
   - Go to your service → **Variables** tab
   - Add all variables from your `.env` file:
     - `PORT` (Railway sets this automatically, but you can override)
     - `MONGODB_URI` (use Railway's MongoDB connection string)
     - `SMTP_HOST`
     - `SMTP_PORT`
     - `SMTP_SECURE`
     - `SMTP_USER`
     - `SMTP_PASS`
     - `CLIENT_EMAIL`

6. **Deploy:**
   - Railway will automatically deploy
   - Your API will be live at: `https://your-app-name.up.railway.app`

### Step 3: Update Frontend

Update the `BACKEND_URL` in your frontend `js/form.js`:

```javascript
const BACKEND_URL = "https://your-app-name.up.railway.app";
```

## 🔧 MongoDB Setup

### Option A: MongoDB Atlas (Recommended)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create database user
4. Whitelist IP (0.0.0.0/0 for Railway)
5. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/feedback_collector`

### Option B: Railway MongoDB

1. Add MongoDB service in Railway
2. Use the provided connection string in `MONGODB_URI`

## 📧 Email Configuration

### Gmail Setup

1. Enable 2-Step Verification
2. Generate App Password: [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Use the app password in `SMTP_PASS`

### Other Providers

- **Outlook:** `smtp-mail.outlook.com`, port `587`
- **SendGrid:** Use their SMTP settings
- **Mailgun:** Use their SMTP settings

## 🔒 CORS Configuration

CORS is enabled by default to allow requests from your Netlify frontend. The backend accepts requests from any origin. For production, you may want to restrict this:

```javascript
app.use(cors({
  origin: 'https://your-netlify-site.netlify.app'
}));
```

## 🧪 Testing

### Test Health Endpoint

```bash
curl https://your-backend-url.onrender.com/health
```

### Test Form Submission

```bash
curl -X POST https://your-backend-url.onrender.com/submit \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "phoneNumber": "1234567890",
    "email": "test@example.com",
    "message": "This is a test message"
  }'
```

## 📝 Notes

- The backend returns JSON responses (no HTML rendering)
- Frontend handles all redirects and UI
- Form validation happens on both client and server
- Email sending failures don't block form submission
- MongoDB connection failures are logged but don't block email sending

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check `MONGODB_URI` is correct
- Verify IP is whitelisted (for Atlas)
- Check database user credentials

### Email Not Sending
- Verify Gmail app password is correct
- Check SMTP settings
- Verify `CLIENT_EMAIL` is correct

### CORS Errors
- Ensure `cors` package is installed
- Check that `app.use(cors())` is in server.js
- Verify frontend URL is correct

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **nodemailer** - Email service
- **express-validator** - Form validation
- **cors** - CORS middleware
- **dotenv** - Environment variables

## 📄 License

ISC

