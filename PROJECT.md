# Sales Analytics Hub - Project Plan

## 1. Visão Geral
O **Sales Analytics Hub** é uma plataforma centralizada para análise de dados de vendas e logística. O objetivo é fornecer insights acionáveis através de um dashboard interativo, utilizando a velocidade do Polars para processamento de dados em Parquet e Inteligência Artificial para análise qualitativa.

## 2. Arquitetura do Sistema

A arquitetura é composta por três camadas principais:

### A. Backend / API (FastAPI)
- **Tecnologia:** Python com FastAPI.
- **Processamento de Dados:** Polars para leitura e transformação de arquivos Parquet (`data/*.parquet`).
- **Segurança:** Implementação de OAuth2 com JWT (JSON Web Tokens).
- **IA:** Integração com LLMs (ex: OpenAI, Anthropic) para gerar resumos e insights baseados nos dados processados.
- **ORM:** SQLModel ou SQLAlchemy para interação com o SQLite.

### B. Dashboard / Frontend (Next.js)
- **Tecnologia:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Visualização:** Recharts, Chart.js ou Plotly.js para gráficos interativos.
- **Estado/Auth:** NextAuth.js ou gerenciamento customizado de tokens JWT.
- **UI Components:** Shadcn UI para uma interface moderna e responsiva.

### C. Banco de Dados (SQLite)
- **Função:** Armazenar dados relacionais, configurações e metadados.
- **Não armazena:** Os dados brutos de vendas (estes ficam em arquivos Parquet para performance).

---

## 3. Comunicação entre Componentes

1.  **Frontend → Backend (REST API):**
    - O Dashboard solicita dados analíticos via endpoints REST.
    - Todas as requisições (exceto login/registro) incluem um `Bearer Token` (JWT) no header.
2.  **Backend → SQLite:**
    - O FastAPI consulta o banco para validar usuários, recuperar preferências de dashboard e chaves de API.
3.  **Backend → Parquet/Polars:**
    - O FastAPI utiliza o Polars para ler arquivos `.parquet` sob demanda, realizando agregações e filtros em alta performance.
4.  **Backend → AI Provider:**
    - Dados agregados são enviados para um provedor de IA para gerar insights em linguagem natural.
5.  **Backend → Frontend:**
    - O backend retorna um JSON contendo tanto os dados estruturados (para os gráficos) quanto os insights de IA (texto).

---

## 4. Estrutura do Banco de Dados (SQLite)

### Tabelas Principais:
-   **`users`**: `id` (UUID), `email`, `password_hash`, `full_name`, `role`, `created_at`.
-   **`user_preferences`**: `id`, `user_id` (FK), `theme`, `default_filters` (JSON), `dashboard_layout` (JSON).
-   **`api_keys`**: `id`, `user_id` (FK), `key_name`, `key_hash`, `scopes`, `expires_at`.
-   **`analysis_history`**: `id`, `user_id` (FK), `query_params` (JSON), `ai_insight_summary`, `timestamp`.
-   **`datasets_metadata`**: `id`, `filename`, `description`, `last_processed_at`, `row_count`.

---

## 5. Rotas da API (FastAPI)

Toda a API segue o prefixo `/api/v1`.

### A. Autenticação (`/auth`)
- `POST /auth/register`: Cadastro de novo usuário. Recebe `email`, `password`, `full_name`.
- `POST /auth/login`: Autenticação via formulário OAuth2. Retorna `access_token` e `token_type`.
- `GET /auth/me`: Retorna os dados do usuário logado baseado no token.

### B. Analytics (`/analytics`)
- `GET /analytics/overview`: Resumo de KPIs (Vendas Totais, Ticket Médio, Taxa de Devolução).
- `GET /analytics/sales`: Dados agregados para gráficos.
  - Query params: `start_date`, `end_date`, `category`, `group_by` (day/month/year).
- `GET /analytics/logistics`: Performance de frete, prazos médios e KM rodados por transportadora.
- `POST /analytics/ai-insight`: Gera insight contextual usando LLM.
  - Payload: `{ "context": "string", "data_summary": "object" }`.

### C. Usuário & Configurações (`/user`)
- `GET /user/preferences`: Recupera configurações de UI (tema dark/light, colunas visíveis).
- `PATCH /user/preferences`: Atualiza as preferências do usuário.
- `GET /user/api-keys`: Lista chaves de API ativas.
- `POST /user/api-keys`: Cria uma nova chave com escopo específico.

### D. Gestão de Dados (`/datasets`)
- `GET /datasets`: Lista arquivos `.parquet` e `.csv` na pasta `data/`.
- `GET /datasets/{filename}/preview`: Retorna o schema e as primeiras 5 linhas (via Polars).

---

## 6. Ordem de Implementação (Dependency Graph)

A implementação segue uma ordem lógica para garantir que cada etapa possa ser testada com a anterior concluída.

1.  **Fundação (Infra):**
    - Setup (SQLite).
    - Configuração do Ambiente Virtual (`uv`) e Variáveis de Ambiente (`.env`).
2.  **Segurança (Backend Auth):**
    - Criação das tabelas de usuários.
    - Implementação do fluxo de JWT (Login/Registro).
    - *Necessário para que as outras rotas sejam protegidas.*
3.  **Data Engine (Polars):**
    - Criação do serviço centralizado que lê e filtra Parquet/CSV usando Polars.
    - Implementação dos endpoints de `/analytics`.
    - *Permite que o frontend já consuma dados reais.*
4.  **Frontend Base (Next.js):**
    - Inicialização do projeto Next.js.
    - Criação das páginas de Login/Cadastro e integração com a API de Auth.
    - *Porta de entrada do sistema.*
5.  **Dashboard UI (Visual):**
    - Implementação dos cards de KPI e gráficos (Recharts/Chart.js).
    - Integração com os filtros globais (Data/Categoria).
    - *Consome a Data Engine.*
6.  **IA & Preferências (Refinamento):**
    - Integração com a API da OpenAI/Anthropic para os insights automáticos.
    - Implementação da persistência de Tema e Layout no banco de dados.
    - *Toque final de personalização e inteligência.*

---

## 7. Diretrizes para Geração de Código
- **Backend:** Organizar em pastas `app/api/v1/endpoints/`, `app/core/`, `app/db/`, `app/services/`.
- **Frontend:** Utilizar o padrão `App Router` do Next.js. Componentes de UI devem ser puros (recebem props), componentes de página gerenciam estado de busca de dados.
- **Tipagem:** TypeScript obrigatório no frontend; Pydantic/Typing obrigatório no backend.
- **Performance:** Todas as transformações de dados pesadas DEVEM ser feitas no Polars (backend) antes de enviar para o frontend.
