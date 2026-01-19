# CampusHire AI - Setup Guide

## Prerequisites

- Python 3.9+
- Node.js 18+
- PostgreSQL (or use SQLite for development)
- Ollama (for AI features) - [Install Ollama](https://ollama.ai)

## Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment**
   - Windows: `venv\Scripts\activate`
   - Linux/Mac: `source venv/bin/activate`

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update the following variables:
     ```
     DATABASE_URL=postgresql://user:password@localhost/campushire_db
     SECRET_KEY=your-secret-key-here
     SMTP_USER=your-email@gmail.com
     SMTP_PASSWORD=your-app-password
     ADMIN_PASSWORD=your-admin-password
     ```

6. **Set up database**
   - Create PostgreSQL database: `createdb campushire_db`
   - Or update DATABASE_URL to use SQLite: `sqlite:///./campushire.db`

7. **Run migrations** (if using Alembic)
   ```bash
   alembic upgrade head
   ```

8. **Start backend server**
   ```bash
   uvicorn main:app --reload
   ```

   Backend will run on `http://localhost:8000`

## Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   - Create `.env` file:
     ```
     VITE_API_URL=http://localhost:8000/api/v1
     ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3000`

## Ollama Setup (for AI features)

1. **Install Ollama**
   - Download from [ollama.ai](https://ollama.ai)
   - Or use: `curl https://ollama.ai/install.sh | sh`

2. **Pull required model**
   ```bash
   ollama pull llama2
   # or
   ollama pull mistral
   ```

3. **Start Ollama server**
   ```bash
   ollama serve
   ```

   Ollama will run on `http://localhost:11434`

## Email Configuration (Gmail)

1. **Enable 2-Step Verification** on your Google account
2. **Generate App Password**:
   - Go to Google Account → Security → App passwords
   - Generate password for "Mail"
   - Use this password in `SMTP_PASSWORD`

## Quick Start (Development)

1. Start PostgreSQL (or use SQLite)
2. Start Ollama: `ollama serve`
3. Start Backend: `cd backend && uvicorn main:app --reload`
4. Start Frontend: `cd frontend && npm run dev`
5. Open browser: `http://localhost:3000`

## Testing

### Backend API
- API docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

### Test User Flow
1. Sign up with email
2. Verify OTP
3. Complete profile
4. Share interview experience
5. View dashboard

## Troubleshooting

### Database Connection Issues
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Try SQLite for quick testing

### Ollama Connection Issues
- Ensure Ollama is running: `ollama serve`
- Check OLLAMA_BASE_URL in `.env`
- AI features will use fallback responses if Ollama is unavailable

### Email Not Sending
- Verify SMTP credentials
- Check Gmail app password is correct
- Check firewall/network settings

## Production Deployment

1. Set `SECRET_KEY` to a strong random value
2. Use production database (PostgreSQL recommended)
3. Configure proper CORS origins
4. Set up SSL/HTTPS
5. Use environment variables for all secrets
6. Set up proper logging and monitoring
