import requests
import sys

BASE_URL = "http://localhost:3333/api/v1"

def test_user_management():
    # 1. Login
    print("Tentando login...")
    login_data = {
        "email": "ads_ribeiro@hotmail.com",
        "password": "123456"
    }
    response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
    if response.status_code != 200:
        print(f"Erro no login: {response.text}")
        return
    
    token = response.json()["access_token"]
    user = response.json()["user"]
    headers = {"Authorization": f"Bearer {token}"}
    
    print(f"Logado como: {user['email']} (Admin: {user.get('is_superuser', False)})")
    
    # 2. List Users
    print("\nListando usuários...")
    response = requests.get(f"{BASE_URL}/users/", headers=headers)
    if response.status_code == 200:
        users = response.json()
        print(f"Encontrados {len(users)} usuários.")
        for u in users:
            print(f"- {u['email']} (ID: {u['id']}, Ativo: {u['is_active']}, Admin: {u['is_superuser']})")
    else:
        print(f"Erro ao listar usuários: {response.status_code} - {response.text}")
        if response.status_code == 403:
            print(">>> DICA: O usuário logado não é um superuser. Precisamos torná-lo admin no banco de dados.")

if __name__ == "__main__":
    test_user_management()
