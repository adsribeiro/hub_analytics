import polars as pl
from pathlib import Path
from typing import Optional, List, Dict, Any

class DataService:
    def __init__(self):
        # Resolve path relative to this file
        base_path = Path(__file__).parent.parent.parent.parent
        self.file_path = base_path / "vendas_devolucoes_final.parquet"
        
        if not self.file_path.exists():
            self.file_path = Path("vendas_devolucoes_final.parquet")
    
    def get_lazy_df(self) -> pl.LazyFrame:
        if not self.file_path.exists():
             raise FileNotFoundError(f"Arquivo não encontrado: {self.file_path.absolute()}")
        return pl.scan_parquet(self.file_path)

    def _apply_filters(
        self, 
        lf: pl.LazyFrame, 
        ano: Optional[int] = None, 
        mes: Optional[int] = None,
        gerente: Optional[str] = None,
        supervisor: Optional[str] = None,
        representante: Optional[str] = None,
        uf: Optional[str] = None
    ) -> pl.LazyFrame:
        if ano is not None:
            lf = lf.filter(pl.col("ANO") == int(ano))
        if mes is not None:
            lf = lf.filter(pl.col("MES") == int(mes))
        if gerente:
            lf = lf.filter(pl.col("NOMGER") == gerente)
        if supervisor:
            lf = lf.filter(pl.col("NOMSUP") == supervisor)
        if representante:
            lf = lf.filter(pl.col("NOMREP") == representante)
        if uf:
            lf = lf.filter(pl.col("SIGUFS") == uf)
        return lf

    def get_overview(self, **filters):
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        
        results = lf.select([
            pl.col("VLRLIQ_NET").sum().alias("total_sales"),
            pl.col("NUMNFV").n_unique().alias("total_orders"),
            pl.col("CODPRO").n_unique().alias("unique_products"),
            (pl.col("VLRLIQ_NET").sum() / pl.max_horizontal([pl.col("NUMNFV").n_unique(), 1])).alias("avg_ticket")
        ]).collect().to_dicts()[0]
        
        for key in results:
            if results[key] is None:
                results[key] = 0
                
        return results

    def get_sales_by_month(self, limit: int = 12, **filters):
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        return (
            lf.group_by("ANO_MES")
            .agg(pl.col("VLRLIQ_NET").sum().alias("sales"))
            .sort("ANO_MES", descending=True)
            .limit(limit)
            .sort("ANO_MES")
            .collect()
            .to_dicts()
        )

    def get_sales_by_brand(self, limit: int = 5, **filters):
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        return (
            lf.group_by("NOMMAR")
            .agg(pl.col("VLRLIQ_NET").sum().alias("sales"))
            .sort("sales", descending=True)
            .limit(limit)
            .collect()
            .to_dicts()
        )

    def get_filter_options(self) -> Dict[str, List[Any]]:
        lf = self.get_lazy_df()
        
        # Coleta valores únicos separadamente para evitar erro de dimensões (ShapeError)
        res_anos = lf.select(pl.col("ANO").unique().sort()).collect()
        res_gerentes = lf.select(pl.col("NOMGER").unique().sort()).collect()
        res_supervisores = lf.select(pl.col("NOMSUP").unique().sort()).collect()
        res_representantes = lf.select(pl.col("NOMREP").unique().sort()).collect()
        res_ufs = lf.select(pl.col("SIGUFS").unique().sort()).collect()
        
        return {
            "anos": [v for v in res_anos["ANO"].to_list() if v],
            "gerentes": [v for v in res_gerentes["NOMGER"].to_list() if v],
            "supervisores": [v for v in res_supervisores["NOMSUP"].to_list() if v],
            "representantes": [v for v in res_representantes["NOMREP"].to_list() if v],
            "ufs": [v for v in res_ufs["SIGUFS"].to_list() if v]
        }

    def get_commissions(self, **filters):
        """Calculates commissions based on sales data."""
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        
        # Aggregating by hierarchy
        # We'll calculate a theoretical commission of 3% for the example
        COMMISSION_RATE = 0.03
        
        commissions = (
            lf.group_by(["NOMGER", "NOMSUP", "NOMREP"])
            .agg([
                pl.col("VLRLIQ_NET").sum().alias("total_sales"),
                pl.col("NUMNFV").n_unique().alias("orders_count"),
                (pl.col("VLRLIQ_NET").sum() * COMMISSION_RATE).alias("commission_value")
            ])
            .sort("total_sales", descending=True)
            .collect()
            .to_dicts()
        )
        
        return commissions

    def get_regional_sales(self, **filters):
        """Aggregates sales by state (UF) for map visualization."""
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        
        return (
            lf.group_by("SIGUFS")
            .agg([
                pl.col("VLRLIQ_NET").sum().alias("sales"),
                pl.col("NUMNFV").n_unique().alias("orders")
            ])
            .collect()
            .to_dicts()
        )

    def get_preview(self, n_rows: int = 5, **filters):
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        return lf.head(n_rows).collect().to_dicts()

data_service = DataService()
