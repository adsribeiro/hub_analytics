import uvicorn
import sys
import os

# Add current directory to path to allow imports from app
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def main():
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)


if __name__ == "__main__":
    main()
