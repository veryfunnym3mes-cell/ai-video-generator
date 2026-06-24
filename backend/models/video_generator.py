from datetime import datetime
from models import db
from enum import Enum

class VideoStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"

class Video(db.Model):
    """Video model for storing video metadata"""
    __tablename__ = 'videos'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=True)
    prompt = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), default=VideoStatus.PENDING)
    file_path = db.Column(db.String(512), nullable=True)
    duration = db.Column(db.Integer, default=30)
    fps = db.Column(db.Integer, default=24)
    resolution = db.Column(db.String(20), default="1280x720")
    style = db.Column(db.String(100), default="cinematic")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    completed_at = db.Column(db.DateTime, nullable=True)
    error_message = db.Column(db.Text, nullable=True)
    progress = db.Column(db.Integer, default=0)
    task_id = db.Column(db.String(255), nullable=True)
    
    # Relationships
    scenes = db.relationship('Scene', backref='video', lazy=True, cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Video {self.id}: {self.title}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'prompt': self.prompt,
            'status': self.status,
            'file_path': self.file_path,
            'duration': self.duration,
            'fps': self.fps,
            'resolution': self.resolution,
            'style': self.style,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
            'completed_at': self.completed_at.isoformat() if self.completed_at else None,
            'progress': self.progress,
            'error_message': self.error_message,
        }
