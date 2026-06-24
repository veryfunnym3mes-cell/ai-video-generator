from flask import request, jsonify
from models import db, Video
from models.video_generator import VideoStatus
from routes import api_bp
from utils.helpers import generate_filename, validate_prompt
from tasks.celery_tasks import generate_video_task
import os

@api_bp.route('/videos', methods=['GET'])
def list_videos():
    """Get all videos with pagination"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    videos = Video.query.paginate(page=page, per_page=per_page)
    
    return jsonify({
        'total': videos.total,
        'pages': videos.pages,
        'current_page': page,
        'videos': [v.to_dict() for v in videos.items]
    }), 200

@api_bp.route('/videos/<int:video_id>', methods=['GET'])
def get_video(video_id):
    """Get a specific video"""
    video = Video.query.get_or_404(video_id)
    return jsonify(video.to_dict()), 200

@api_bp.route('/videos/generate', methods=['POST'])
def generate_video():
    """Start a new video generation task"""
    data = request.get_json()
    
    # Validate input
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    prompt = data.get('prompt')
    title = data.get('title', 'Untitled Video')
    duration = data.get('duration', 30)
    style = data.get('style', 'cinematic')
    resolution = data.get('resolution', '1280x720')
    
    # Validate prompt
    is_valid, message = validate_prompt(prompt)
    if not is_valid:
        return jsonify({'error': message}), 400
    
    # Create video record
    video = Video(
        title=title,
        description=data.get('description'),
        prompt=prompt,
        duration=duration,
        style=style,
        resolution=resolution,
        status=VideoStatus.PENDING
    )
    
    db.session.add(video)
    db.session.commit()
    
    # Queue the generation task
    task = generate_video_task.delay(video.id, prompt, duration, style, resolution)
    video.task_id = task.id
    db.session.commit()
    
    return jsonify({
        'id': video.id,
        'task_id': task.id,
        'status': video.status,
        'message': 'Video generation started'
    }), 201

@api_bp.route('/videos/<int:video_id>/status', methods=['GET'])
def get_video_status(video_id):
    """Get the status of a video generation"""
    video = Video.query.get_or_404(video_id)
    
    return jsonify({
        'id': video.id,
        'status': video.status,
        'progress': video.progress,
        'error_message': video.error_message
    }), 200

@api_bp.route('/videos/<int:video_id>', methods=['DELETE'])
def delete_video(video_id):
    """Delete a video"""
    video = Video.query.get_or_404(video_id)
    
    # Delete file if exists
    if video.file_path and os.path.exists(video.file_path):
        try:
            os.remove(video.file_path)
        except OSError:
            pass
    
    db.session.delete(video)
    db.session.commit()
    
    return jsonify({'message': 'Video deleted successfully'}), 200

@api_bp.route('/videos/<int:video_id>/download', methods=['GET'])
def download_video(video_id):
    """Download a video file"""
    from flask import send_file
    
    video = Video.query.get_or_404(video_id)
    
    if not video.file_path or not os.path.exists(video.file_path):
        return jsonify({'error': 'Video file not found'}), 404
    
    return send_file(
        video.file_path,
        as_attachment=True,
        download_name=f"{video.title}.mp4"
    )

@api_bp.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy'}), 200
