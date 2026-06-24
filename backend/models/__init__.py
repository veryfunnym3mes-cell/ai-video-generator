from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

from .video_generator import Video
from .scene_generator import Scene

__all__ = ['db', 'Video', 'Scene']
