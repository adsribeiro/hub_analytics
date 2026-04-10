import polars as pl
import time

def test_parquet():
    start = time.time()
    print("Iniciando leitura lazy...")
    df_lazy = pl.scan_parquet("vendas_devolucoes_final.parquet")
    print(f"Scan lazy concluído em {time.time() - start:.4f}s")
    
    start = time.time()
    print("Executando contagem (collect)...")
    count = df_lazy.select(pl.len()).collect().item()
    print(f"Contagem: {count} registros em {time.time() - start:.4f}s")
    
    start = time.time()
    print("Lendo tudo (read_parquet)...")
    df = pl.read_parquet("vendas_devolucoes_final.parquet")
    print(f"Leitura completa em {time.time() - start:.4f}s")

if __name__ == "__main__":
    test_parquet()
