import requests
import os
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

class TextToSpeech:
    """Generate voiceover using text-to-speech services"""
    
    @staticmethod
    def generate_voiceover_openai(text: str, output_path: str, voice: str = 'nova') -> bool:
        """Generate voiceover using OpenAI Text-to-Speech API"""
        try:
            api_key = os.getenv('OPENAI_API_KEY')
            headers = {
                'Authorization': f'Bearer {api_key}',
            }
            
            data = {
                'model': 'tts-1-hd',
                'input': text,
                'voice': voice,
                'speed': 1.0
            }
            
            response = requests.post(
                'https://api.openai.com/v1/audio/speech',
                headers=headers,
                json=data
            )
            
            if response.status_code == 200:
                with open(output_path, 'wb') as f:
                    f.write(response.content)
                return True
            else:
                print(f'Error: {response.status_code} - {response.text}')
                return False
        
        except Exception as e:
            print(f'Error generating voiceover: {e}')
            return False
    
    @staticmethod
    def generate_voiceover_google(text: str, output_path: str) -> bool:
        """Generate voiceover using Google Text-to-Speech API"""
        try:
            from google.cloud import texttospeech
            
            client = texttospeech.TextToSpeechClient()
            
            input_text = texttospeech.SynthesisInput(text=text)
            voice = texttospeech.VoiceSelectionParams(
                language_code="en-US",
                name="en-US-Neural2-C",
                ssml_gender=texttospeech.SsmlVoiceGender.FEMALE,
            )
            
            audio_config = texttospeech.AudioConfig(
                audio_encoding=texttospeech.AudioEncoding.MP3,
            )
            
            response = client.synthesize_speech(
                request={"input": input_text, "voice": voice, "audio_config": audio_config}
            )
            
            with open(output_path, "wb") as out:
                out.write(response.audio_content)
            
            return True
        
        except Exception as e:
            print(f'Error generating voiceover with Google: {e}')
            return False
