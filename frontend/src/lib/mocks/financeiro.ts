export interface FinancialKPI {
  value: number;
  delta: number;
  label: string;
  type: 'currency' | 'number' | 'percentage';
}

export interface CashFlowData {
  month: string;
  revenues: number;
  expenses: number;
  balance: number;
}

export interface ExpenseCategory {
  category: string;
  value: number;
  color: string;
}

export const financialMocks = {
  kpis: {
    revenues: { value: 1250400.50, delta: 12.5, label: 'Receita Total', type: 'currency' },
    expenses: { value: 840200.30, delta: -3.2, label: 'Despesa Total', type: 'currency' },
    balance: { value: 410200.20, delta: 24.8, label: 'Lucro Líquido', type: 'currency' },
    defaultRate: { value: 4.2, delta: 1.1, label: 'Inadimplência', type: 'percentage' },
  },
  cashFlow: [
    { month: 'Jan', revenues: 980000, expenses: 820000, balance: 160000 },
    { month: 'Fev', revenues: 1100000, expenses: 850000, balance: 250000 },
    { month: 'Mar', revenues: 1050000, expenses: 890000, balance: 160000 },
    { month: 'Abr', revenues: 1250400, expenses: 840200, balance: 410200 },
  ],
  expensesByCategory: [
    { category: 'Operacional', value: 450000, color: '#0ea5e9' },
    { category: 'Folha de Pagto', value: 250000, color: '#f59e0b' },
    { category: 'Impostos', value: 80000, color: '#ef4444' },
    { category: 'Marketing', value: 60200, color: '#10b981' },
  ],
  insights: [
    { type: 'success', text: 'Margem de lucro aumentou 5% em relação ao mês anterior.' },
    { type: 'warning', text: 'Inadimplência subiu levemente (1.1%). Atenção ao fluxo de recebíveis.' },
    { type: 'info', text: 'Próximo grande vencimento de impostos em 10 dias (R$ 45k).' }
  ]
};
