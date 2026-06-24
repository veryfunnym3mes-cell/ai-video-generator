from datetime import datetime
from models import db

class Scene(db.Model):
    """Scene model for storing individual video scenes"""
    __tablename__ = 'scenes'
    
    id = db.Column(db.Integer, primary_key=True)
    video_id = db.Column(db.Integer, db.ForeignKey('videos.id'), nullable=False)
    scene_number = db.Column(db.Integer, nullable=False)
    description = db.Column(db.Text, nullable=False)
    duration = db.Column(db.Float, default=3.0)
    image_path = db.Column(db.String(512), nullable=True)
    audio_path = db.Column(db.String(512), nullable=True)
    background_music_path = db.Column(db.String(512), nullable=True)
    transition_type = db.Column(db.String(50), default="fade")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<Scene {self.video_id}: {self.scene_number}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'video_id': self.video_id,
            'scene_number': self.scene_number,
            'description': self.description,
            'duration': self.duration,
            'image_path': self.image_path,
            'audio_path': self.audio_path,
            'background_music_path': self.background_music_path,
            'transition_type': self.transition_type,
            'created_at': self.created_at.isoformat(),
        }
