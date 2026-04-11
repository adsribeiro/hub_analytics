import polars as pl
from pathlib import Path
from typing import Optional, List, Dict, Any
from datetime import datetime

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
        
        current_ano = filters.get("ano")
        current_mes = filters.get("mes")
        
        if current_ano is None or current_mes is None:
            max_period = lf.select([
                pl.col("ANO").max().alias("ano"),
                pl.col("MES").filter(pl.col("ANO") == pl.col("ANO").max()).max().alias("mes")
            ]).collect().to_dicts()[0]
            
            current_ano = current_ano or max_period["ano"]
            current_mes = current_mes or max_period["mes"]

        prev_mes = 12 if int(current_mes) == 1 else int(current_mes) - 1
        prev_ano = int(current_ano) - 1 if int(current_mes) == 1 else int(current_ano)
        
        current_filters = {**filters, "ano": current_ano, "mes": current_mes}
        lf_current = self._apply_filters(lf, **current_filters)
        
        current_metrics = lf_current.select([
            pl.col("VLRLIQ_NET").sum().alias("sales"),
            pl.col("NUMNFV").n_unique().alias("orders"),
            pl.col("CODCLI").n_unique().alias("clients"),
            (pl.col("VLRLIQ_NET").sum() / pl.max_horizontal([pl.col("NUMNFV").n_unique(), 1])).alias("avg_ticket")
        ]).collect().to_dicts()[0]

        prev_filters = {**filters, "ano": prev_ano, "mes": prev_mes}
        lf_prev = self._apply_filters(lf, **prev_filters)
        
        prev_metrics = lf_prev.select([
            pl.col("VLRLIQ_NET").sum().alias("sales"),
            pl.col("NUMNFV").n_unique().alias("orders"),
            pl.col("CODCLI").n_unique().alias("clients"),
            (pl.col("VLRLIQ_NET").sum() / pl.max_horizontal([pl.col("NUMNFV").n_unique(), 1])).alias("avg_ticket")
        ]).collect().to_dicts()[0]

        def calc_delta(curr, prev):
            if not prev or prev == 0: return 0
            return round(((curr - prev) / prev) * 100, 2)

        results = {
            "sales": {"value": current_metrics["sales"] or 0, "delta": calc_delta(current_metrics["sales"] or 0, prev_metrics["sales"] or 0)},
            "orders": {"value": current_metrics["orders"] or 0, "delta": calc_delta(current_metrics["orders"] or 0, prev_metrics["orders"] or 0)},
            "clients": {"value": current_metrics["clients"] or 0, "delta": calc_delta(current_metrics["clients"] or 0, prev_metrics["clients"] or 0)},
            "avg_ticket": {"value": current_metrics["avg_ticket"] or 0, "delta": calc_delta(current_metrics["avg_ticket"] or 0, prev_metrics["avg_ticket"] or 0)},
            "period": f"{current_mes}/{current_ano}"
        }

        insights = []
        if results["sales"]["delta"] > 10:
            insights.append({"type": "success", "text": f"Faturamento com forte alta de {results['sales']['delta']}% em relação ao mês anterior."})
        elif results["sales"]["delta"] < -10:
            insights.append({"type": "warning", "text": f"Alerta: Queda de {abs(results['sales']['delta'])}% no faturamento identificado."})
            
        if results["avg_ticket"]["delta"] > 5:
            insights.append({"type": "info", "text": "O ticket médio subiu, indicando vendas de maior valor ou mix de produtos premium."})

        results["insights"] = insights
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

    def get_detailed_sales(self, limit: int = 100, **filters):
        """Returns a filtered list of sales with summary metrics and operational insights."""
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
        
        # 1. Summary Metrics
        summary = lf.select([
            pl.col("VLRLIQ_NET").sum().alias("total_sales"),
            pl.col("NUMNFV").n_unique().alias("total_orders"),
            (pl.col("VLRLIQ_NET").sum() / pl.max_horizontal([pl.col("NUMNFV").n_unique(), 1])).alias("avg_ticket"),
            pl.col("QTDFAT_NET").sum().alias("total_items")
        ]).collect().to_dicts()[0]
        
        # 2. Daily Concentration (Heatmap data)
        # Handle Date conversion safely
        daily_sales = (
            lf.with_columns(
                pl.col("DATEMI").cast(pl.Date).dt.weekday().alias("weekday")
            )
            .group_by("weekday")
            .agg(pl.col("VLRLIQ_NET").sum().alias("sales"))
            .sort("weekday")
            .collect()
            .to_dicts()
        )
        
        # 3. Enhanced Records
        sales_list = (
            lf.sort("DATEMI", descending=True)
            .limit(limit)
            .collect()
            .to_dicts()
        )
        
        return {
            "summary": summary,
            "daily_sales": daily_sales,
            "records": sales_list
        }

    def get_filter_options(self) -> Dict[str, List[Any]]:
        lf = self.get_lazy_df()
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
        lf = self.get_lazy_df()
        lf = self._apply_filters(lf, **filters)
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
