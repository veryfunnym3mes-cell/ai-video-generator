from tasks import celery_app
from models import db, Video
from models.video_generator import VideoStatus
from utils.ffmpeg_handler import FFmpegHandler
from utils.helpers import generate_filename, ensure_directory_exists
import os
from config import Config

@celery_app.task(bind=True)
def generate_video_task(self, video_id, prompt, duration, style, resolution):
    """Celery task to generate video"""
    try:
        video = Video.query.get(video_id)
        if not video:
            return {'error': 'Video not found'}
        
        # Update status to processing
        video.status = VideoStatus.PROCESSING
        video.progress = 0
        db.session.commit()
        
        # Update progress
        self.update_state(state='PROGRESS', meta={'current': 10, 'total': 100, 'status': 'Initializing...'})
        video.progress = 10
        db.session.commit()
        
        # Create uploads directory
        ensure_directory_exists(Config.UPLOAD_FOLDER)
        
        # Check FFmpeg
        self.update_state(state='PROGRESS', meta={'current': 20, 'total': 100, 'status': 'Checking dependencies...'})
        if not FFmpegHandler.check_ffmpeg_installed():
            raise Exception('FFmpeg not installed')
        
        video.progress = 20
        db.session.commit()
        
        # TODO: Implement actual video generation logic
        # For now, this is a placeholder
        
        # Update progress
        self.update_state(state='PROGRESS', meta={'current': 50, 'total': 100, 'status': 'Generating scenes...'})
        video.progress = 50
        db.session.commit()
        
        # Generate video file (placeholder)
        filename = generate_filename('.mp4')
        file_path = os.path.join(Config.UPLOAD_FOLDER, filename)
        
        # TODO: Generate actual video file
        # For now, create a dummy file
        with open(file_path, 'wb') as f:
            f.write(b'Video placeholder')
        
        self.update_state(state='PROGRESS', meta={'current': 90, 'total': 100, 'status': 'Finalizing...'})
        video.progress = 90
        db.session.commit()
        
        # Update video record
        video.file_path = file_path
        video.status = VideoStatus.COMPLETED
        video.progress = 100
        db.session.commit()
        
        self.update_state(state='SUCCESS', meta={'current': 100, 'total': 100, 'status': 'Complete'})
        
        return {'video_id': video_id, 'file_path': file_path, 'status': 'completed'}
        
    except Exception as e:
        video = Video.query.get(video_id)
        if video:
            video.status = VideoStatus.FAILED
            video.error_message = str(e)
            db.session.commit()
        
        self.update_state(state='FAILURE', meta={'error': str(e)})
        raise
