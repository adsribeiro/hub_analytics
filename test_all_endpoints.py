import httpx
import time
import sys

# URL base do servidor (presumindo porta 3333 conforme configurado no frontend)
BASE_URL = "http://127.0.0.1:3333/api/v1"

def test_flow():
    with httpx.Client(base_url=BASE_URL, timeout=180.0) as client:
        # 1. Testar se o servidor está online (root)
        try:
            res = httpx.get("http://127.0.0.1:3333/")
            print(f"Server Status: {res.status_code}")
            if res.status_code != 200:
                print("ERRO: Servidor não está respondendo em http://127.0.0.1:3333/")
                return
        except Exception as e:
            print(f"ERRO: Não foi possível conectar ao servidor: {e}")
            print("Certifique-se de que o backend está rodando: 'cd backend; uv run uvicorn app.main:app --port 3333'")
            return

        # 2. Registrar Usuário de Teste
        test_user = {
            "email": f"test_{int(time.time())}@example.com",
            "password": "testpassword123",
            "name": "Usuário de Teste"
        }
        print(f"\n--- Testando /auth/register ---")
        res = client.post("/auth/register", json=test_user)
        print(f"Status: {res.status_code}")
        if res.status_code != 200:
            print(f"Erro no registro: {res.text}")
            return
        token = res.json()["access_token"]
        print("Registro OK. Token obtido.")

        # 3. Login
        print(f"\n--- Testando /auth/login ---")
        login_data = {
            "email": test_user["email"],
            "password": test_user["password"]
        }
        res = client.post("/auth/login", json=login_data)
        print(f"Status: {res.status_code}")
        if res.status_code != 200:
            print(f"Erro no login: {res.text}")
            return
        token = res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        print("Login OK.")

        # 4. Testar /auth/me
        print(f"\n--- Testando /auth/me ---")
        res = client.get("/auth/me", headers=headers)
        print(f"Status: {res.status_code}")
        if res.status_code == 200:
            print(f"User: {res.json()['name']} ({res.json()['email']})")

        # 5. Testar Analytics Overview
        print(f"\n--- Testando /analytics/overview ---")
        res = client.get("/analytics/overview", headers=headers)
        print(f"Status: {res.status_code}")
        if res.status_code == 200:
            print(f"Overview: {res.json()}")

        # 6. Testar Sales by Month
        print(f"\n--- Testando /analytics/sales-by-month ---")
        res = client.get("/analytics/sales-by-month", headers=headers)
        print(f"Status: {res.status_code}")
        if res.status_code == 200:
            data = res.json()
            print(f"Retornados {len(data)} meses.")

        # 7. Testar Sales by Brand
        print(f"\n--- Testando /analytics/sales-by-brand ---")
        res = client.get("/analytics/sales-by-brand", headers=headers)
        print(f"Status: {res.status_code}")
        if res.status_code == 200:
            data = res.json()
            print(f"Retornadas {len(data)} marcas.")

        # 8. Testar Sales by Category
        print(f"\n--- Testando /analytics/sales-by-category ---")
        res = client.get("/analytics/sales-by-category", headers=headers)
        print(f"Status: {res.status_code}")
        if res.status_code == 200:
            data = res.json()
            print(f"Retornadas {len(data)} categorias.")

        # 9. Testar Dataset Preview
        print(f"\n--- Testando /datasets/preview ---")
        res = client.get("/datasets/preview?n_rows=3", headers=headers)
        print(f"Status: {res.status_code}")
        if res.status_code == 200:
            data = res.json()
            print(f"Preview (primeiras 3 linhas): {len(data)} registros retornados.")

        print("\n--- TESTE FINALIZADO COM SUCESSO ---")

if __name__ == "__main__":
    test_flow()
