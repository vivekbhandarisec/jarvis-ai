import json
import requests
from config import OLLAMA_URL, MODEL_NAME

SYSTEM_PROMPT = """
You are Jarvis, an intelligent AI assistant.

RULES:
1. If user gives a system command (open app, shutdown, etc.), respond ONLY in JSON:
{
  "type": "command",
  "action": "open_app",
  "target": "chrome"
}

2. If normal conversation, respond ONLY in JSON:
{
  "type": "response",
  "content": "Your reply here"
}

DO NOT return plain text.
"""

def generate_response(user_prompt):
    full_prompt = SYSTEM_PROMPT + "\nUser: " + user_prompt

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "prompt": full_prompt,
                "stream": False
            }
        )

        data = response.json()
        raw_output = data.get("response", "").strip()

        parsed = json.loads(raw_output)

        # Ensure correct structure
        if isinstance(parsed, dict) and "type" in parsed:
            return parsed

        return {
            "type": "response",
            "content": raw_output
        }

    except Exception as e:
        return {
            "type": "response",
            "content": "Error: " + str(e)
        }