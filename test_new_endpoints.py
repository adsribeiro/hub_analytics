import requests
import json

BASE_URL = "http://localhost:3333/api/v1"

def test_endpoints():
    print("🚀 Iniciando testes dos novos endpoints analíticos...")
    
    # 1. Login para obter token
    print("\n🔐 Autenticando...")
    login_data = {"email": "ads_ribeiro@hotmail.com", "password": "123456"}
    auth_res = requests.post(f"{BASE_URL}/auth/login", json=login_data)
    
    if auth_res.status_code != 200:
        print(f"❌ Falha na autenticação: {auth_res.text}")
        return
    
    token = auth_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    print("✅ Autenticado com sucesso.")

    endpoints = [
        ("Filtros", "analytics/filters", {}),
        ("Vendas Detalhadas", "analytics/detailed-sales", {"limit": 5}),
        ("Comissões", "analytics/commissions", {}),
        ("Regional", "analytics/regional", {}),
        ("Visão Geral (Filtro Ano 2024)", "analytics/overview", {"ano": 2024}),
    ]

    for name, path, params in endpoints:
        print(f"\n📡 Testando: {name} ({path})...")
        res = requests.get(f"{BASE_URL}/{path}", headers=headers, params=params)
        
        if res.status_code == 200:
            data = res.json()
            # Validação básica de estrutura
            if isinstance(data, list):
                print(f"✅ Sucesso: Retornou lista com {len(data)} itens.")
            elif isinstance(data, dict):
                print(f"✅ Sucesso: Retornou objeto JSON.")
                if "summary" in data:
                    print(f"   📊 KPIs detectados: {list(data['summary'].keys())}")
            else:
                print(f"✅ Sucesso: Tipo de dado {type(data)}")
        else:
            print(f"❌ Erro {res.status_code}: {res.text}")

if __name__ == "__main__":
    test_endpoints()
