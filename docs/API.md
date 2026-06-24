# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### Videos

#### List Videos
```
GET /videos?page=1&per_page=10
```

**Response:**
```json
{
  "total": 25,
  "pages": 3,
  "current_page": 1,
  "videos": [
    {
      "id": 1,
      "title": "My First Video",
      "description": "A test video",
      "prompt": "A sunset over the ocean",
      "status": "completed",
      "file_path": "/uploads/video_20240624_143020_a1b2c3d4.mp4",
      "duration": 30,
      "fps": 24,
      "resolution": "1280x720",
      "style": "cinematic",
      "created_at": "2024-06-24T14:30:20",
      "updated_at": "2024-06-24T14:31:45",
      "completed_at": "2024-06-24T14:31:45",
      "progress": 100,
      "error_message": null
    }
  ]
}
```

#### Get Single Video
```
GET /videos/:id
```

**Response:** Single video object (same structure as above)

#### Generate Video
```
POST /videos/generate
Content-Type: application/json
```

**Request Body:**
```json
{
  "prompt": "A futuristic city with flying cars and neon lights",
  "title": "Futuristic City",
  "description": "Optional description",
  "duration": 30,
  "style": "cinematic",
  "resolution": "1280x720"
}
```

**Response:**
```json
{
  "id": 2,
  "task_id": "abc-123-def-456",
  "status": "pending",
  "message": "Video generation started"
}
```

#### Get Video Status
```
GET /videos/:id/status
```

**Response:**
```json
{
  "id": 2,
  "status": "processing",
  "progress": 45,
  "error_message": null
}
```

#### Delete Video
```
DELETE /videos/:id
```

**Response:**
```json
{
  "message": "Video deleted successfully"
}
```

#### Download Video
```
GET /videos/:id/download
```

**Response:** Binary video file (MP4)

### Health Check
```
GET /health
```

**Response:**
```json
{
  "status": "healthy"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Prompt must be at least 10 characters"
}
```

### 404 Not Found
```json
{
  "error": "Not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Status Values
- `pending` - Waiting to be processed
- `processing` - Currently generating
- `completed` - Successfully generated
- `failed` - Generation failed
- `cancelled` - Generation was cancelled

## Style Options
- `cinematic` - Professional film style
- `cartoon` - Animated cartoon style
- `realistic` - Photorealistic style
- `abstract` - Abstract art style
- `anime` - Anime/manga style

## Resolution Options
- `1280x720` - 720p HD
- `1920x1080` - 1080p Full HD
- `2560x1440` - 1440p 2K
