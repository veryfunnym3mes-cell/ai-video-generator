import subprocess
import os
from pathlib import Path

class FFmpegHandler:
    """Handle FFmpeg operations for video processing"""
    
    @staticmethod
    def check_ffmpeg_installed():
        """Check if FFmpeg is installed"""
        try:
            subprocess.run(['ffmpeg', '-version'], capture_output=True, check=True)
            return True
        except (subprocess.CalledProcessError, FileNotFoundError):
            return False
    
    @staticmethod
    def merge_audio_video(video_path, audio_path, output_path):
        """Merge audio and video files"""
        try:
            cmd = [
                'ffmpeg',
                '-i', video_path,
                '-i', audio_path,
                '-c:v', 'copy',
                '-c:a', 'aac',
                '-shortest',
                output_path,
                '-y'
            ]
            subprocess.run(cmd, check=True, capture_output=True)
            return True
        except subprocess.CalledProcessError as e:
            print(f"FFmpeg error: {e}")
            return False
    
    @staticmethod
    def add_background_music(video_path, music_path, output_path, music_volume=0.3):
        """Add background music to video"""
        try:
            cmd = [
                'ffmpeg',
                '-i', video_path,
                '-i', music_path,
                '-filter_complex', f'[1:a]volume={music_volume}[a1];[0:a][a1]amerge=inputs=2[a]',
                '-map', '0:v',
                '-map', '[a]',
                '-c:v', 'copy',
                '-c:a', 'aac',
                '-shortest',
                output_path,
                '-y'
            ]
            subprocess.run(cmd, check=True, capture_output=True)
            return True
        except subprocess.CalledProcessError as e:
            print(f"FFmpeg error: {e}")
            return False
    
    @staticmethod
    def create_video_from_images(image_folder, output_path, fps=24, duration=3):
        """Create video from image sequence"""
        try:
            input_pattern = os.path.join(image_folder, '%04d.png')
            cmd = [
                'ffmpeg',
                '-framerate', str(fps),
                '-i', input_pattern,
                '-c:v', 'libx264',
                '-pix_fmt', 'yuv420p',
                output_path,
                '-y'
            ]
            subprocess.run(cmd, check=True, capture_output=True)
            return True
        except subprocess.CalledProcessError as e:
            print(f"FFmpeg error: {e}")
            return False
    
    @staticmethod
    def get_video_duration(video_path):
        """Get duration of a video file in seconds"""
        try:
            cmd = [
                'ffprobe',
                '-v', 'error',
                '-show_entries', 'format=duration',
                '-of', 'default=noprint_wrappers=1:nokey=1:noprint_wrappers=1',
                video_path
            ]
            result = subprocess.run(cmd, capture_output=True, text=True, check=True)
            return float(result.stdout.strip())
        except (subprocess.CalledProcessError, ValueError):
            return None
