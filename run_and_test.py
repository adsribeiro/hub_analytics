import subprocess
import time
import httpx
import sys
import os

def wait_for_server(url, timeout=15):
    start_time = time.time()
    while time.time() - start_time < timeout:
        try:
            res = httpx.get(url)
            if res.status_code == 200:
                return True
        except:
            pass
        time.sleep(1)
    return False

def run_tests():
    # Caminhos absolutos
    root_dir = os.path.abspath(os.path.dirname(__file__))
    backend_dir = os.path.join(root_dir, "backend")
    
    print(f"--- Iniciando servidor backend em {backend_dir} ---")
    
    # Inicia o uvicorn como processo filho. 
    # No Windows, precisamos usar shell=True se o executável 'uv' não estiver no PATH global mas disponível no shell.
    # Mas tentaremos sem shell primeiro.
    process = subprocess.Popen(
        ["uv", "run", "uvicorn", "app.main:app", "--port", "3333"],
        cwd=backend_dir,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        shell=True # Adicionado para melhor compatibilidade no Windows
    )
    
    try:
        print("Aguardando o servidor (porta 3333)...")
        if wait_for_server("http://127.0.0.1:3333/"):
            print("Servidor ONLINE. Iniciando testes...")
            
            # Roda o script de teste
            test_result = subprocess.run(
                ["uv", "run", "python", "test_all_endpoints.py"],
                cwd=root_dir,
                text=True,
                capture_output=True,
                shell=True
            )
            
            print(test_result.stdout)
            if test_result.stderr:
                print("ERROS NO TESTE:")
                print(test_result.stderr)
        else:
            print("ERRO: O servidor não subiu a tempo.")
            # Verificar se houve erro imediato na saída
            # Não podemos usar communicate() pois ele bloqueia, mas podemos tentar ler stdout/stderr
            print("Verificando logs do servidor...")
            
    except Exception as e:
        print(f"Erro inesperado: {e}")
    finally:
        print("Finalizando servidor...")
        # No Windows, terminate() pode não matar processos filhos de shell=True
        # subprocess.run(["taskkill", "/F", "/T", "/PID", str(process.pid)]) 
        process.terminate()

if __name__ == "__main__":
    run_tests()
