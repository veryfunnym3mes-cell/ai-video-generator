# AI Video Generator

A full-stack web application that generates videos from text descriptions using AI. Transform your creative ideas into dynamic videos with just a text prompt.

## Features

- 🎬 Text-to-Video generation powered by AI
- 🎨 Scene composition and animation
- 🔊 AI-generated voiceover and background music
- 📊 Real-time generation progress tracking
- 💾 Video storage and management
- 🎯 Customizable video parameters (duration, style, resolution)
- 🌐 Full web application with responsive UI

## Tech Stack

### Backend
- **Framework**: Flask
- **Video Processing**: FFmpeg, OpenCV, moviepy
- **AI Models**: OpenAI API, Anthropic Claude
- **Database**: SQLite/PostgreSQL
- **Task Queue**: Celery with Redis

### Frontend
- **Framework**: React.js
- **Styling**: Tailwind CSS
- **State Management**: Redux
- **Video Player**: video.js
- **API Client**: Axios

## Installation

### Prerequisites
- Python 3.9+
- Node.js 16+
- FFmpeg
- Redis (for task queue)

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Environment Variables

Create `.env` files in both backend and frontend directories:

**Backend `.env`:**
```
OPENAI_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here
DATABASE_URL=sqlite:///videos.db
REDIS_URL=redis://localhost:6379
FLASK_ENV=development
```

**Frontend `.env`:**
```
REACT_APP_API_URL=http://localhost:5000
```

## Running the Application

### Start Redis (required for task queue)
```bash
redis-server
```

### Start Celery Worker
```bash
cd backend
celery -A tasks.celery_app worker --loglevel=info
```

### Start Backend
```bash
cd backend
python app.py
```

### Start Frontend (in new terminal)
```bash
cd frontend
npm start
```

The application will be available at `http://localhost:3000`

## Usage

1. **Create a Video**: Navigate to the home page and enter your text prompt
2. **Customize Settings**: Choose video duration, style, resolution, and other parameters
3. **Generate**: Click "Generate Video" and watch real-time progress
4. **Download**: Once complete, download your generated video
5. **Manage**: View all generated videos in the library

## Project Structure

```
ai-video-generator/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── models/
│   │   ├── video_generator.py
│   │   ├── scene_generator.py
│   │   └── audio_generator.py
│   ├── routes/
│   │   ├── api.py
│   │   └── auth.py
│   ├── tasks/
│   │   └── celery_tasks.py
│   ├── utils/
│   │   ├── ffmpeg_handler.py
│   │   └── helpers.py
│   └── uploads/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── package.json
│   └── tailwind.config.js
└── docs/
    ├── API.md
    └── SETUP.md
```

## API Endpoints

- `POST /api/videos/generate` - Generate a new video
- `GET /api/videos` - List all generated videos
- `GET /api/videos/:id` - Get video details
- `DELETE /api/videos/:id` - Delete a video
- `GET /api/videos/:id/status` - Check generation status
- `GET /api/videos/:id/download` - Download video

## Contributing

Feel free to fork and submit pull requests for any improvements!

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open a GitHub issue.
