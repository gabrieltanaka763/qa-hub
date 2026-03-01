# 🌲 QA Hub - Central de Conhecimento para Automação

O **QA Hub** é uma plataforma interativa para gerenciar e aprender ferramentas de automação de testes (Web, Mobile e API). Construído com React, Express e SQLite, ele oferece uma experiência fluida para documentar processos, guias e checklists de qualidade.

---

## 🚀 Como Rodar Localmente (Windows)

Este guia foi preparado para usuários de Windows. Siga os passos abaixo para configurar o ambiente.

### 1. 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

*   **Node.js (Versão 18 ou superior):** Baixe o instalador `.msi` em [nodejs.org](https://nodejs.org/).
*   **Git:** Para clonar o repositório. Baixe em [git-scm.com](https://git-scm.com/).
*   **Visual Studio Code (Recomendado):** O melhor editor para trabalhar com este projeto.

### 2. 📥 Clonando o Projeto

Abra o **PowerShell** ou o **Prompt de Comando (CMD)** e execute:

```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd qahub
```

### 3. 📦 Instalando Dependências

Dentro da pasta do projeto, execute o comando para instalar todas as bibliotecas necessárias (Frontend e Backend):

```bash
npm install
```

*Nota: Se encontrar erros de permissão no Windows, tente rodar o terminal como Administrador.*

### 4. ⚙️ Configuração do Banco de Dados

O projeto utiliza **SQLite**, um banco de dados que não precisa de instalação separada. O arquivo `qahub.db` será criado automaticamente na primeira vez que você rodar o servidor.

### 5. 🏃‍♂️ Iniciando a Aplicação

Para rodar o projeto em modo de desenvolvimento (onde o servidor e o front-end rodam juntos), execute:

```bash
npm run dev
```

Após o comando, você verá uma mensagem no terminal indicando que o servidor está rodando.
*   **URL Local:** [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Estrutura do Projeto

*   `/src`: Contém todo o código do **Front-end** (React + Tailwind).
    *   `/src/pages`: Telas principais (Home, Categorias, Detalhes).
    *   `/src/components`: Componentes reutilizáveis (Sidebar, Modais, Cards).
*   `server.ts`: O **Back-end** (Express + SQLite). Gerencia as rotas de API e persistência de dados.
*   `qahub.db`: Arquivo do banco de dados (gerado automaticamente).

---

## 💡 Dicas para Windows

*   **Terminal:** Recomendamos usar o terminal integrado do VS Code (`Ctrl + '`).
*   **Erros de Execução de Scripts:** Se o PowerShell bloquear a execução de scripts, rode este comando como administrador:
    `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
*   **Node Version:** Se precisar gerenciar múltiplas versões do Node, recomendamos o [nvm-windows](https://github.com/coreybutler/nvm-windows).

---

## 📝 Comandos Úteis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento na porta 3000. |
| `npm run build` | Gera a versão de produção do front-end na pasta `/dist`. |
| `npm run lint` | Verifica erros de tipagem no TypeScript. |

---

**Versão:** 0.0.1
**Desenvolvido para:** Engenheiros de QA e Automação.
