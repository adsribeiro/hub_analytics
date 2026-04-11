import uvicorn
import sys
import os

# Add current directory to path to allow imports from app
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def main():
    # Voltando para 0.0.0.0 para aceitar conexões de qualquer dispositivo na rede
    uvicorn.run("app.main:app", host="0.0.0.0", port=3333, reload=True)


if __name__ == "__main__":
    main()
