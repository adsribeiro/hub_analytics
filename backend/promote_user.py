from sqlmodel import Session, select
from app.db.session import engine
from app.models.models import User

def make_admin(email: str):
    with Session(engine) as session:
        statement = select(User).where(User.email == email)
        result = session.exec(statement).first()
        if result:
            result.is_superuser = True
            session.add(result)
            session.commit()
            print(f"Sucesso: Usuário {email} agora é Admin (Superuser).")
        else:
            print(f"Erro: Usuário {email} não encontrado.")

if __name__ == "__main__":
    make_admin("ads_ribeiro@hotmail.com")
