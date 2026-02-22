# BACKEND
# cd enviroment
cd jarvis-backend

# Virtual enviroment setup
python -m venv venv
venv\Scripts\activate

# Restart server:
uvicorn main:app --reload

# --------------------------

# FRONTEND
# cd enviroment
cd jarvis-frontend

# Start server:
npm run dev