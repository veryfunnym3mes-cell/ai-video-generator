import anthropic
import json
from typing import Dict, List, Optional
import os
from dotenv import load_dotenv

load_dotenv()

class AnthropicVideoGenerator:
    """Generate videos using Anthropic Claude API"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv('ANTHROPIC_API_KEY')
        self.client = anthropic.Anthropic(api_key=self.api_key)
    
    def break_prompt_into_scenes(self, prompt: str, max_duration: int = 30) -> List[Dict]:
        """Use Claude to break down the prompt into individual scenes"""
        try:
            message = self.client.messages.create(
                model="claude-3-sonnet-20240229",
                max_tokens=1024,
                messages=[
                    {
                        "role": "user",
                        "content": f"""Break down this video prompt into individual scenes.
                        Return a JSON array of scenes with this structure:
                        [{{
                            "scene_number": 1,
                            "description": "Scene description",
                            "duration": 3
                        }}]
                        
                        Each scene should be 3-5 seconds. Total duration: {max_duration} seconds max.
                        
                        Prompt: {prompt}"""
                    }
                ]
            )
            
            content = message.content[0].text
            # Parse JSON from response
            import re
            json_match = re.search(r'\[.*\]', content, re.DOTALL)
            if json_match:
                scenes = json.loads(json_match.group())
                return scenes
            return []
        except Exception as e:
            print(f'Error breaking prompt into scenes: {e}')
            return []
    
    def generate_image_prompt(self, scene_description: str, style: str) -> str:
        """Generate a detailed image prompt"""
        try:
            message = self.client.messages.create(
                model="claude-3-sonnet-20240229",
                max_tokens=300,
                messages=[
                    {
                        "role": "user",
                        "content": f"""Create a detailed, vivid image prompt for {style} style.
                        Scene: {scene_description}
                        
                        Return only the image prompt, no explanations."""
                    }
                ]
            )
            
            return message.content[0].text
        except Exception as e:
            print(f'Error generating image prompt: {e}')
            return scene_description
    
    def generate_voiceover_script(self, scene_description: str) -> str:
        """Generate voiceover script for a scene"""
        try:
            message = self.client.messages.create(
                model="claude-3-sonnet-20240229",
                max_tokens=200,
                messages=[
                    {
                        "role": "user",
                        "content": f"""Write a professional voiceover script (50-100 words).
                        Scene: {scene_description}
                        
                        Return only the script, no explanations."""
                    }
                ]
            )
            
            return message.content[0].text
        except Exception as e:
            print(f'Error generating voiceover script: {e}')
            return ''
    
    def generate_music_prompt(self, video_style: str, mood: str) -> str:
        """Generate a prompt for background music selection"""
        try:
            message = self.client.messages.create(
                model="claude-3-sonnet-20240229",
                max_tokens=200,
                messages=[
                    {
                        "role": "user",
                        "content": f"""Suggest background music for a {video_style} video with a {mood} mood.
                        Return suggestions as a JSON array:
                        ["genre1", "genre2", "genre3"]"""
                    }
                ]
            )
            
            content = message.content[0].text
            import re
            json_match = re.search(r'\[.*\]', content, re.DOTALL)
            if json_match:
                return json_match.group()
            return ''
        except Exception as e:
            print(f'Error generating music prompt: {e}')
            return ''
