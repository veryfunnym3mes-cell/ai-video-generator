from PIL import Image, ImageDraw, ImageFont
import cv2
import numpy as np
from pathlib import Path
import os

class SceneComposer:
    """Compose scenes and create video frames"""
    
    def __init__(self, resolution=(1280, 720), fps=24):
        self.width, self.height = resolution
        self.fps = fps
    
    def create_placeholder_image(self, scene_description: str, style: str) -> Image.Image:
        """Create a placeholder image for testing"""
        # Create a gradient background
        image = Image.new('RGB', (self.width, self.height), color=(20, 20, 40))
        draw = ImageDraw.Draw(image)
        
        # Add gradient effect
        for y in range(self.height):
            r = int((y / self.height) * 100 + 50)
            g = int((y / self.height) * 80 + 40)
            b = int((y / self.height) * 150 + 100)
            draw.line([(0, y), (self.width, y)], fill=(r, g, b))
        
        # Add text
        try:
            # Try to use a default font, fall back if not available
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 40)
        except:
            font = ImageFont.load_default()
        
        # Wrap text
        words = scene_description.split()
        lines = []
        current_line = []
        
        for word in words:
            current_line.append(word)
            if len(' '.join(current_line)) > 40:
                lines.append(' '.join(current_line[:-1]))
                current_line = [word]
        if current_line:
            lines.append(' '.join(current_line))
        
        # Draw text
        y_position = self.height // 2 - (len(lines) * 30) // 2
        for line in lines:
            draw.text((self.width // 2, y_position), line, fill=(255, 255, 255), font=font, anchor="mm")
            y_position += 50
        
        return image
    
    def apply_transition(self, image1: Image.Image, image2: Image.Image, 
                        transition_type: str, progress: float) -> Image.Image:
        """Apply transition effect between two images"""
        if transition_type == 'fade':
            alpha = int(255 * progress)
            image1.putalpha(255 - alpha)
            image2.putalpha(alpha)
            result = Image.new('RGB', (self.width, self.height), color=(0, 0, 0))
            result.paste(image1, (0, 0), image1)
            result.paste(image2, (0, 0), image2)
            return result
        
        elif transition_type == 'slide_left':
            offset = int(self.width * progress)
            result = Image.new('RGB', (self.width, self.height))
            result.paste(image1, (-offset, 0))
            result.paste(image2, (self.width - offset, 0))
            return result
        
        elif transition_type == 'slide_right':
            offset = int(self.width * progress)
            result = Image.new('RGB', (self.width, self.height))
            result.paste(image1, (offset, 0))
            result.paste(image2, (-self.width + offset, 0))
            return result
        
        elif transition_type == 'zoom':
            scale = 1 + (0.2 * progress)
            new_size = (int(self.width * scale), int(self.height * scale))
            zoomed = image1.resize(new_size, Image.Resampling.LANCZOS)
            offset_x = (new_size[0] - self.width) // 2
            offset_y = (new_size[1] - self.height) // 2
            result = zoomed.crop((offset_x, offset_y, offset_x + self.width, offset_y + self.height))
            return result
        
        else:
            return image1
    
    def create_video_from_scenes(self, scenes: list, output_path: str) -> bool:
        """Create video from scene descriptions"""
        try:
            # Create video writer
            fourcc = cv2.VideoWriter_fourcc(*'mp4v')
            out = cv2.VideoWriter(output_path, fourcc, self.fps, (self.width, self.height))
            
            total_frames = 0
            
            for scene in scenes:
                # Create placeholder image for each scene
                image = self.create_placeholder_image(
                    scene.get('description', 'Scene'),
                    'cinematic'
                )
                
                # Convert PIL image to OpenCV format
                cv_image = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
                
                # Calculate frames for this scene
                scene_duration = scene.get('duration', 3.0)
                frames_for_scene = int(self.fps * scene_duration)
                
                # Write frames
                for _ in range(frames_for_scene):
                    out.write(cv_image)
                    total_frames += 1
            
            out.release()
            return True
        
        except Exception as e:
            print(f'Error creating video: {e}')
            return False
