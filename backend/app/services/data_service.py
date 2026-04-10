import polars as pl
from pathlib import Path
from typing import Optional

class DataService:
    def __init__(self):
        # Resolve path relative to this file: app/services/data_service.py -> backend -> root
        base_path = Path(__file__).parent.parent.parent.parent
        self.file_path = base_path / "vendas_devolucoes_final.parquet"
        
        if not self.file_path.exists():
            # Try current directory as fallback
            self.file_path = Path("vendas_devolucoes_final.parquet")
    
    def get_lazy_df(self) -> pl.LazyFrame:
        if not self.file_path.exists():
             raise FileNotFoundError(f"Arquivo não encontrado: {self.file_path.absolute()}")
        return pl.scan_parquet(self.file_path)

    def get_overview(self):
        df = self.get_lazy_df()
        
        # Using correct column names from the parquet file
        results = df.select([
            pl.col("VLRLIQ_NET").sum().alias("total_sales"),
            pl.col("NUMNFV").n_unique().alias("total_orders"),
            pl.col("CODPRO").n_unique().alias("unique_products"),
            (pl.col("VLRLIQ_NET").sum() / pl.col("NUMNFV").n_unique()).alias("avg_ticket")
        ]).collect().to_dicts()[0]
        
        return results

    def get_sales_by_month(self, limit: int = 12):
        df = self.get_lazy_df()
        return (
            df.group_by("ANO_MES")
            .agg(pl.col("VLRLIQ_NET").sum().alias("sales"))
            .sort("ANO_MES", descending=True)
            .limit(limit)
            .sort("ANO_MES") # Return in chronological order for chart
            .collect()
            .to_dicts()
        )

    def get_sales_by_brand(self, limit: int = 5):
        df = self.get_lazy_df()
        return (
            df.group_by("NOMMAR")
            .agg(pl.col("VLRLIQ_NET").sum().alias("sales"))
            .sort("sales", descending=True)
            .limit(limit)
            .collect()
            .to_dicts()
        )

    def get_sales_by_category(self, limit: int = 5):
        df = self.get_lazy_df()
        return (
            df.group_by("CLFPRO")
            .agg(pl.col("VLRLIQ_NET").sum().alias("sales"))
            .sort("sales", descending=True)
            .limit(limit)
            .collect()
            .to_dicts()
        )

    def get_sales_data(self, limit: int = 100):
        df = self.get_lazy_df()
        return df.limit(limit).collect().to_dicts()

    def get_preview(self, n_rows: int = 5):
        df = self.get_lazy_df()
        return df.head(n_rows).collect().to_dicts()

data_service = DataService()
