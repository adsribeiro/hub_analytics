import sys
import os
from sqlmodel import Session, select, create_engine
from datetime import datetime

# Add backend to path
sys.path.append(os.path.abspath(os.path.dirname(__file__)))
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "backend")))

from app.models.models import User, UserPreferences
from app.core.config import settings
from app.core import security

engine = create_engine(settings.DATABASE_URL, echo=True)

def debug_register():
    print(f"Testando conexão com {settings.DATABASE_URL}...")
    try:
        with Session(engine) as session:
            email = f"debug_{int(datetime.now().timestamp())}@example.com"
            print(f"Tentando criar usuário: {email}")
            user = User(
                email=email,
                hashed_password=security.get_password_hash("password123"),
                name="Debug User"
            )
            session.add(user)
            session.commit()
            session.refresh(user)
            print(f"Usuário criado com ID: {user.id}")
            
            print("Criando preferências...")
            prefs = UserPreferences(user_id=user.id)
            session.add(prefs)
            session.commit()
            print("Preferências criadas.")
            
    except Exception as e:
        print(f"ERRO NO BANCO DE DADOS: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    debug_register()
