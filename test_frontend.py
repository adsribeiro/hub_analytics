import os
import sys

print("--- Verificando Frontend ---")
try:
    print("Validando config...")
    if os.path.exists('frontend/next.config.ts'):
        print("Configuração encontrada.")
    else:
        print("next.config.ts não encontrado!")
    
    print("Executando npm run lint...")
    result = os.system("cd frontend && npm run lint")
    if result == 0:
        print("Frontend: Lint e tipos OK.")
    else:
        print("Frontend: Foram encontrados problemas no Lint ou Tipos.")
except Exception as e:
    print(f"Erro ao validar frontend: {e}")
