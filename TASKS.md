# Sales Analytics Hub - Executable Tasks

Este documento detalha as tarefas necessárias para a implementação do Sales Analytics Hub. Cada tarefa foi projetada para ser executada de forma independente por um agente, respeitando as dependências listadas.

---

## Módulo: Servidor e API (Backend)

### Task B1: Setup Inicial e Infraestrutura
- **Descrição:** Configurar o ambiente base do projeto utilizando `uv` para Python 3.12+.
- **O que fazer:**
    - Inicializar o projeto com `uv init`.
    - Configurar `pyproject.toml` com dependências: `fastapi`, `uvicorn`, `sqlmodel`, `polars`, `pyarrow`, `python-dotenv`, `python-jose`, `passlib`.
    - Criar banco SQlite.
    - Criar arquivo `.env.example` com chaves necessárias (DB_URL, JWT_SECRET, etc).
- **Dependência:** Nenhuma.

### Task B2: Banco de Dados e Modelagem
- **Descrição:** Implementar a camada de dados e migrações.
- **O que fazer:**
    - Configurar a conexão com o banco via SQLModel.
    - Criar modelos para `User`, `UserPreferences`, `ApiKey`, `AnalysisHistory`, e `DatasetMetadata`.
    - Configurar o **Alembic** para gerenciamento de migrações.
    - Implementar scripts de seed inicial (opcional).
- **Dependência:** Task B1.

### Task B3: Sistema de Autenticação (JWT)
- **Descrição:** Implementar o fluxo completo de segurança e usuários.
- **O que fazer:**
    - Criar rotas `POST /auth/register` e `POST /auth/login`.
    - Implementar hash de senhas com `passlib`.
    - Implementar geração e validação de tokens JWT.
    - Criar dependência `get_current_user` para proteger rotas.
    - Implementar rota `GET /auth/me`.
- **Dependência:** Task B2.

### Task B4: Gestão de Projetos e Datasets
- **Descrição:** Implementar o CRUD para gestão de metadados dos arquivos de dados.
- **O que fazer:**
    - Criar rotas para listar datasets disponíveis na pasta `data/`.
    - Implementar `GET /datasets/{filename}/preview` usando Polars (retornar 5 linhas + colunas).
    - Criar sistema para salvar/editar metadados (nome amigável, descrição) no banco de dados.
- **Dependência:** Task B2 e B3.

### Task B5: Data Engine (Consulta Parquet)
- **Descrição:** Criar o serviço core de processamento de dados com Polars.
- **O que fazer:**
    - Criar uma classe `DataService` que encapsula a leitura de `vendas_devolucoes_final.parquet`.
    - Implementar métodos de filtro (data, categoria, região).
    - Garantir performance na leitura e transformação (lazy evaluation do Polars).
- **Dependência:** Ter o arquivo `.parquet` na pasta `data/`.

### Task B6: Analytics e Geração de Gráficos
- **Descrição:** Implementar endpoints que retornam dados estruturados para o frontend.
- **O que fazer:**
    - Implementar `GET /analytics/overview` (KPIs calculados: Total Sales, Avg Ticket, Return Rate).
    - Implementar `GET /analytics/sales` (Dados agregados para gráficos de linha/barra).
    - Integrar com o `DataService` da Task B5.
- **Dependência:** Task B5.

### Task B7: Segurança e Proteções
- **Descrição:** Refinar a segurança da API para produção.
- **O que fazer:**
    - Configurar Middleware de **CORS** para aceitar o domínio do frontend.
    - Implementar tratamento de erros global (Exception Handlers).
    - Adicionar validações de input com Pydantic.
    - (Opcional) Implementar Rate Limiting simples.
- **Dependência:** Task B3.

---

## Módulo: Dashboard (Frontend)

### Task F1: Setup Inicial Next.js
- **Descrição:** Inicializar o projeto frontend moderno.
- **O que fazer:**
    - Criar projeto Next.js 14+ (App Router, TS, Tailwind, ESLint).
    - Instalar Shadcn UI e configurar componentes base (Button, Card, Input).
    - Configurar `axios` ou `fetch` wrapper com tratamento de tokens.
- **Dependência:** Nenhuma.

### Task F2: Telas de Login e Registro
- **Descrição:** Implementar a interface de autenticação.
- **O que fazer:**
    - Criar páginas `/login` e `/register`.
    - Implementar formulários com validação (ex: `react-hook-form` + `zod`).
    - Gerenciar o estado de autenticação (armazenar JWT no Cookie ou Context).
    - Criar redirecionamento automático se não estiver logado.
- **Dependência:** Task F1.

### Task F3: Dashboard Layout e Sidebar
- **Descrição:** Criar a estrutura visual principal da aplicação.
- **O que fazer:**
    - Criar componente de Sidebar com navegação.
    - Criar Navbar com perfil de usuário e troca de tema (Dark/Light).
    - Garantir responsividade em dispositivos mobile.
- **Dependência:** Task F1.

### Task F4: Tela Principal (KPIs e Gráficos)
- **Descrição:** Implementar a visualização dos dados analíticos.
- **O que fazer:**
    - Criar cards de KPI (`SalesValue`, `OrderCount`, `Returns`).
    - Implementar gráficos usando **Recharts** (Linha para vendas no tempo, Pizza/Barra para categorias).
    - Adicionar skeletons para estados de loading.
- **Dependência:** Task F3.

### Task F5: Integração API e Filtros
- **Descrição:** Conectar a interface aos dados reais do backend e permitir exploração.
- **O que fazer:**
    - Implementar componente de Filtro Global (Range de Data, Categoria).
    - Sincronizar filtros com os endpoints `/analytics`.
    - Implementar a área de "IA Insights" (exibir texto retornado pela API).
- **Dependência:** Task F4 e Task B6 (Backend pronto).

---

## Orientações para os Agentes

1.  **Surgical Changes:** Façam alterações cirúrgicas e sigam os padrões de cada linguagem (PEP8 para Python, Convenções Next.js).
2.  **Validação:** Após cada tarefa de backend, rodem testes ou chamem os endpoints via `curl` para validar. No frontend, verifiquem o console do navegador e a responsividade.
3.  **Ambiente:** Usem sempre `uv run` para comandos Python dentro do workspace.
