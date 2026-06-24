# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Python 3.9+**
   ```bash
   python --version
   ```

2. **Node.js 16+**
   ```bash
   node --version
   npm --version
   ```

3. **FFmpeg**
   - **macOS**: `brew install ffmpeg`
   - **Ubuntu/Debian**: `sudo apt-get install ffmpeg`
   - **Windows**: Download from https://ffmpeg.org/download.html

4. **Redis** (for task queue)
   - **macOS**: `brew install redis`
   - **Ubuntu/Debian**: `sudo apt-get install redis-server`
   - **Windows**: Download from https://github.com/microsoftarchive/redis/releases

## Backend Setup

### 1. Create Virtual Environment
```bash
cd backend
python -m venv venv

# Activate virtual environment
# macOS/Linux:
source venv/bin/activate

# Windows:
venv\Scripts\activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` file and add your API keys:
```env
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
FLASK_ENV=development
DATABASE_URL=sqlite:///videos.db
REDIS_URL=redis://localhost:6379/0
```

### 4. Initialize Database
```bash
python
>>> from app import create_app, db
>>> app = create_app()
>>> with app.app_context():
...     db.create_all()
>>> exit()
```

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

### Terminal 1: Start Redis
```bash
redis-server
```

### Terminal 2: Start Celery Worker
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
celery -A tasks.celery_app worker --loglevel=info
```

### Terminal 3: Start Flask Backend
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py
```

Backend will be available at `http://localhost:5000`

### Terminal 4: Start React Frontend
```bash
cd frontend
npm start
```

Frontend will be available at `http://localhost:3000`

## Troubleshooting

### Redis Connection Error
```bash
# Make sure Redis is running
redis-cli ping
# Should return: PONG
```

### FFmpeg Not Found
```bash
# Verify FFmpeg installation
ffmpeg -version

# If not in PATH, install it:
# macOS
brew install ffmpeg

# Ubuntu/Debian
sudo apt-get install ffmpeg
```

### Database Locked Error
```bash
# Delete the old database and recreate
rm backend/videos.db
# Then restart the backend
```

### CORS Issues
The backend is configured with CORS enabled. If you still have issues:
1. Check that the frontend URL matches in Flask CORS configuration
2. Ensure the backend is running on the correct port

## Development Tips

- **Debug Mode**: Already enabled in development config
- **Hot Reload**: Frontend has hot reload enabled
- **Database Admin**: You can use SQLite browser or DB Browser for SQLite
- **API Testing**: Use Postman or Insomnia to test API endpoints

## Production Deployment

For production deployment:

1. Create `.env.production` with production settings
2. Set `FLASK_ENV=production`
3. Use a production WSGI server (Gunicorn, uWSGI)
4. Use a production database (PostgreSQL recommended)
5. Set up proper Redis/Celery infrastructure
6. Build the React app: `npm run build`
7. Serve the built frontend with a web server (Nginx, Apache)
