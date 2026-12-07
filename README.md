# Full Stack MERN Developer Portfolio

A modern full-stack developer portfolio built with React, Tailwind CSS, Three.js, Framer Motion, Node.js, Express, and MongoDB.

---

## Project Structure

```text
Portfolio/
├── client/          # React + Vite frontend
├── server/          # Node.js + Express + Nodemailer backend
└── package.json     # Root scripts to run client and server together
```

---

## Setup & Installation

### 1. Configure Environment Variables

Create `server/.env` and `client/.env` locally (real `.env` files are git-ignored):

**`server/.env`**:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolio?retryWrites=true&w=majority
NODE_ENV=development
CLIENT_URL=https://your-portfolio.vercel.app

GMAIL_USER=your_gmail@gmail.com
GMAIL_APP_PASSWORD=your_16_char_app_password
NOTIFY_EMAIL=your_gmail@gmail.com
```

**`client/.env`**:
```env
VITE_API_URL=/api
```

### 2. Install Dependencies

```bash
npm run install-all
```

### 3. Run Development Servers

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API status check |
| `GET` | `/api/health` | Server & MongoDB health check |
| `POST` | `/api/contact` | Save contact message to MongoDB and send Gmail notification |

---

## Deployment

### Frontend (Vercel)
1. Import repository in Vercel with Root Directory set to `client`
2. Set `VITE_API_URL` to your deployed backend `/api` URL (e.g. `https://portfolio-api.onrender.com/api`)

### Backend (Render)
1. Deploy `server/` as a Node Web Service (`render.yaml` included)
2. Set environment variables: `MONGODB_URI`, `CLIENT_URL`, `NOTIFY_EMAIL`, `RESEND_API_KEY` (recommended on Render), `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `NODE_ENV=production`
