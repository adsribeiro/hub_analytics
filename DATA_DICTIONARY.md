# 📊 Dicionário de Dados — Dataset `vendas_devolucoes`

## 🧾 Visão Geral
Dataset **vendas_devolucoes_final.parquet** contendo informações de **vendas e devoluções**, com dados comerciais, produtos, clientes, representantes e métricas financeiras (valores brutos, líquidos e ajustados).

---

## 📌 Estrutura das Colunas

### 🔹 Identificação da Transação
- **TIPNFE** (string): Tipo da nota fiscal (ex: venda, devolução)
- **NUMNFV** (int): Número da nota fiscal
- **CODORI** (int): Código de origem da venda

### 🔹 Tempo
- **DATEMI** (date/string): Data de emissão da nota fiscal
- **ANO** (int): Ano da transação
- **MES** (int): Mês da transação
- **ANO_MES** (string): Ano e mês no formato `YYYY-MM`

### 🔹 Cliente
- **CODCLI** (int): Código do cliente
- **NOMCLI** (string): Nome do cliente
- **CODGRE** (int): Código do grupo econômico
- **ENDCLI** (string): Endereço
- **NENCLI** (string): Número do endereço
- **CEPCLI** (int): CEP
- **CIDCLI** (string): Cidade
- **BAICLI** (string): Bairro
- **SIGUFS** (string): Estado (UF)

### 🔹 Produto
- **CODPRO** (int): Código do produto
- **CPLIPV** (string): Descrição complementar
- **NOMMAR** (string): Marca
- **CLFPRO** (string): Classificação/categoria
- **UNIMED** (string): Unidade de medida

### 🔹 Estrutura Comercial
- **CODREP** (int): Código do representante
- **NOMREP** (string): Nome do representante
- **REPSUP** (int): Código do supervisor
- **NOMSUP** (string): Nome do supervisor
- **REPGER** (int): Código do gerente
- **NOMGER** (string): Nome do gerente

### 🔹 Filial
- **CODFIL** (int): Código da filial
- **SIGFIL** (string): Sigla da filial

### 🔹 Métricas de Venda
- **VLRBRU** (float): Valor bruto da venda
- **VLRLIQ** (float): Valor líquido da venda
- **VLRDSC** (float): Valor de desconto
- **QTDFAT** (float): Quantidade faturada
- **PESBRU** (float): Peso bruto
- **PESLIQ** (float): Peso líquido

### 🔹 Métricas Ajustadas (NET)
- **VLRBRU_NET** (float): Valor bruto ajustado
- **VLRLIQ_NET** (float): Valor líquido ajustado
- **VLRDSC_NET** (float): Desconto ajustado
- **QTDFAT_NET** (float): Quantidade ajustada
- **PESLIQ_NET** (float): Peso líquido ajustado

---

## 🧠 Regras de Negócio

- **TIPNFE**
  - `S` = Venda
  - Outros valores podem indicar devoluções ou ajustes

- **Valores**
  - `VLRBRU`: valor antes de descontos
  - `VLRLIQ`: valor após descontos
  - Campos `NET`: valores ajustados (ex: sem devoluções ou impostos)

---

## 🔑 Granularidade

- Nível: **Item de nota fiscal**
- Possíveis chaves:
  - `NUMNFV + CODPRO`
  - `CODCLI`
  - `CODREP`

---

## 📊 Dimensões Analíticas

- **Tempo**: ANO, MES, ANO_MES, DATEMI  
- **Cliente**: CODCLI, CIDCLI, SIGUFS  
- **Produto**: CODPRO, NOMMAR, CLFPRO  
- **Comercial**: CODREP, REPSUP, REPGER  
- **Filial**: CODFIL  

---

## 🚀 Possíveis Aplicações

- Análise de vendas por região e cliente  
- Avaliação de performance de representantes  
- Identificação de devoluções  
- Construção de dashboards analíticos  
- Modelos de previsão de vendas  

---