import os
import uuid
from datetime import datetime
from pathlib import Path

def generate_filename(extension='.mp4'):
    """Generate a unique filename"""
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    unique_id = str(uuid.uuid4())[:8]
    return f"video_{timestamp}_{unique_id}{extension}"

def ensure_directory_exists(directory):
    """Ensure a directory exists, create if it doesn't"""
    Path(directory).mkdir(parents=True, exist_ok=True)
    return directory

def get_file_size(file_path):
    """Get file size in MB"""
    if os.path.exists(file_path):
        return os.path.getsize(file_path) / (1024 * 1024)
    return 0

def clean_old_files(directory, days=7):
    """Remove files older than specified days"""
    import time
    now = time.time()
    cutoff = now - (days * 86400)
    
    for filename in os.listdir(directory):
        file_path = os.path.join(directory, filename)
        if os.path.isfile(file_path):
            if os.stat(file_path).st_mtime < cutoff:
                try:
                    os.remove(file_path)
                except OSError:
                    pass

def validate_prompt(prompt, min_length=10, max_length=1000):
    """Validate user prompt"""
    if not prompt:
        return False, "Prompt cannot be empty"
    if len(prompt) < min_length:
        return False, f"Prompt must be at least {min_length} characters"
    if len(prompt) > max_length:
        return False, f"Prompt must not exceed {max_length} characters"
    return True, "Valid"

def parse_resolution(resolution_str):
    """Parse resolution string like '1280x720' to tuple (1280, 720)"""
    try:
        width, height = map(int, resolution_str.split('x'))
        return (width, height)
    except (ValueError, AttributeError):
        return (1280, 720)  # Default
