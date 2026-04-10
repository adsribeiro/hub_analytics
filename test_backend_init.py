import sys
import os

# Add backend to path to allow imports
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), 'backend')))

try:
    from backend.app.main import app
    print("Backend importado com sucesso. Não há erros de rota.")
    sys.exit(0)
except Exception as e:
    print(f"Erro ao inicializar backend: {e}")
    sys.exit(1)
