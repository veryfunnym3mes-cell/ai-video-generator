import requests
import json
from typing import Dict, List, Optional
import os
from dotenv import load_dotenv

load_dotenv()

class OpenAIVideoGenerator:
    """Generate videos using OpenAI API"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv('OPENAI_API_KEY')
        self.base_url = 'https://api.openai.com/v1'
        self.headers = {
            'Authorization': f'Bearer {self.api_key}',
            'Content-Type': 'application/json',
        }
    
    def break_prompt_into_scenes(self, prompt: str) -> List[Dict[str, str]]:
        """Use GPT to break down the prompt into individual scenes"""
        try:
            response = requests.post(
                f'{self.base_url}/chat/completions',
                headers=self.headers,
                json={
                    'model': 'gpt-4',
                    'messages': [
                        {
                            'role': 'system',
                            'content': '''You are a video script writer. Break down a video prompt into individual scenes.
                            Return a JSON array of scenes with the following structure:
                            [{"scene_number": 1, "description": "Scene description", "duration": 3}]
                            Each scene should be 3-5 seconds long. Total duration should not exceed the specified max_duration.'''
                        },
                        {
                            'role': 'user',
                            'content': f'Break this prompt into scenes: {prompt}. Maximum video duration: 30 seconds.'
                        }
                    ],
                    'temperature': 0.7,
                    'max_tokens': 1000
                }
            )
            
            content = response.json()['choices'][0]['message']['content']
            # Parse JSON from response
            import re
            json_match = re.search(r'\[.*\]', content, re.DOTALL)
            if json_match:
                scenes = json.loads(json_match.group())
                return scenes
        except Exception as e:
            print(f'Error breaking prompt into scenes: {e}')
            return []
    
    def generate_image_prompt(self, scene_description: str, style: str) -> str:
        """Generate a detailed image prompt for DALL-E"""
        try:
            response = requests.post(
                f'{self.base_url}/chat/completions',
                headers=self.headers,
                json={
                    'model': 'gpt-4',
                    'messages': [
                        {
                            'role': 'system',
                            'content': f'You are a prompt engineer for image generation. Create a detailed, vivid prompt for {style} style images.'
                        },
                        {
                            'role': 'user',
                            'content': f'Create a detailed image prompt for: {scene_description}'
                        }
                    ],
                    'temperature': 0.7,
                    'max_tokens': 300
                }
            )
            
            return response.json()['choices'][0]['message']['content']
        except Exception as e:
            print(f'Error generating image prompt: {e}')
            return scene_description
    
    def generate_voiceover_script(self, scene_description: str) -> str:
        """Generate voiceover script for a scene"""
        try:
            response = requests.post(
                f'{self.base_url}/chat/completions',
                headers=self.headers,
                json={
                    'model': 'gpt-4',
                    'messages': [
                        {
                            'role': 'system',
                            'content': 'You are a professional voiceover script writer. Write concise, engaging scripts (50-100 words).'
                        },
                        {
                            'role': 'user',
                            'content': f'Write a voiceover script for this scene: {scene_description}'
                        }
                    ],
                    'temperature': 0.7,
                    'max_tokens': 200
                }
            )
            
            return response.json()['choices'][0]['message']['content']
        except Exception as e:
            print(f'Error generating voiceover script: {e}')
            return ''
