# Guia de Configuração - Hub Analytics

Este documento descreve os passos necessários para configurar o ambiente de desenvolvimento do Hub Analytics em uma nova máquina.

## 📋 Pré-requisitos

Certifique-se de ter as seguintes ferramentas instaladas:

1.  **Git**: Para controle de versão.
2.  **Node.js (v18+)**: Para o ambiente de frontend.
3.  **uv**: Gerenciador de pacotes e ambientes Python (substitui pip/venv).
    *   *Instalação (PowerShell):* `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`

---

## 🚀 Passo a Passo

### 1. Clonar o Repositório
```powershell
git clone https://github.com/adsribeiro/hub_analytics.git
cd hub_analytics
```

### 2. Configuração do Backend (Python)
O backend utiliza o framework FastAPI e o gerenciador `uv`.
```powershell
cd backend

# Instalar dependências e criar o ambiente virtual automaticamente
uv sync

# Criar arquivo de ambiente (caso não exista)
# Certifique-se de configurar as chaves SECRET_KEY e DATABASE_URL
# cp .env.example .env
```

### 3. Configuração do Frontend (Next.js)
O frontend utiliza Next.js 16 com Turbopack.
```powershell
cd ../frontend

# Instalar dependências (utilizando a flag para resolver conflitos geográficos)
npm install --legacy-peer-deps
```

---

## 🛠️ Como Executar

### Iniciar o Backend
```powershell
cd backend
uv run uvicorn app.main:app --reload --port 3333
```
*O backend estará disponível em `http://localhost:3333`.*

### Iniciar o Frontend
```powershell
cd frontend
npm run dev
```
*O frontend estará disponível em `http://localhost:3000`.*

---

## ⚠️ Observações Importantes

*   **Arquivos .env**: Por motivos de segurança, os arquivos `.env` não são enviados para o repositório. Você deve solicitar as chaves de API e segredos JWT para criá-los localmente.
*   **Banco de Dados**: O arquivo `backend/backend.db` (SQLite) está incluído no repositório para fins de desenvolvimento inicial.
*   **Acesso Inicial**: Se as rotas de dashboard redirecionarem para o login e você não tiver um usuário, verifique o script `backend/promote_user.py` para criar um administrador.

---
© 2026 HUB ANALYTICS &bull; INTEGRATED MANAGEMENT SYSTEM
