import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('qahub.db');
db.pragma('foreign_keys = ON');

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS tools (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    category TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS modules (
    id TEXT PRIMARY KEY,
    tool_id TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    parent_id TEXT,
    display_order INTEGER DEFAULT 0,
    FOREIGN KEY (tool_id) REFERENCES tools(id) ON DELETE CASCADE
  );
`);

// Seed initial data
const cypressExists = db.prepare('SELECT count(*) as count FROM tools WHERE id = ?').get('cypress') as { count: number };
if (cypressExists.count === 0) {
  const insertTool = db.prepare('INSERT INTO tools (id, name, description, icon, category) VALUES (?, ?, ?, ?, ?)');
  insertTool.run('cypress', 'Cypress', 'Next generation front end testing tool built for the modern web.', 'Zap', 'web');
}

const cypressModulesCount = db.prepare('SELECT count(*) as count FROM modules WHERE tool_id = ?').get('cypress') as { count: number };
if (cypressModulesCount.count === 0) {
  const insertModule = db.prepare('INSERT INTO modules (id, tool_id, title, content, parent_id, display_order) VALUES (?, ?, ?, ?, ?, ?)');
  
  // Basic modules for Cypress
  insertModule.run('prerequisites', 'cypress', '1. Pré-requisitos', `
### Conhecimentos Necessários
Para começar com Cypress, é importante ter uma base em:
- **JavaScript/TypeScript**: A linguagem principal do Cypress.
- **HTML/CSS**: Para entender seletores e estrutura da página.
- **Node.js**: Ambiente de execução necessário.

### Instalação do Node.js
O Cypress requer o Node.js instalado. Recomendamos a versão LTS.
Você pode baixar em [nodejs.org](https://nodejs.org/).
      `, null, 1);
  
  insertModule.run('setup', 'cypress', '2. Inicialização de Setup', 'Escolha seu sistema operacional para ver as instruções de instalação.', null, 2);
  
  insertModule.run('setup-windows', 'cypress', '🪟 Setup no Windows', `
### Passo a Passo Windows
1. **Instalar Node.js**: Baixe o instalador .msi.
2. **Criar pasta do projeto**:
   \`\`\`bash
   mkdir meu-projeto-cypress
   cd meu-projeto-cypress
   \`\`\`
3. **Iniciar projeto**:
   \`\`\`bash
   npm init -y
   \`\`\`
4. **Instalar Cypress**:
   \`\`\`bash
   npm install cypress --save-dev
   \`\`\`
5. **Abrir Cypress**:
   \`\`\`bash
   npx cypress open
   \`\`\`
          `, 'setup', 1);
  
  insertModule.run('setup-linux', 'cypress', '🐧 Setup no Linux', `
### Passo a Passo Linux (Ubuntu/Debian)
1. **Instalar Node.js**:
   \`\`\`bash
   sudo apt update
   sudo apt install nodejs npm
   \`\`\`
2. **Dependências do Sistema**:
   O Cypress precisa de algumas libs extras no Linux:
   \`\`\`bash
   sudo apt-get install libgtk2.0-0 libgtk-3-0 libgbm-dev libnotify-dev libgconf-2-4 libnss3 libxss1 libasound2 libxtst6 xauth xvfb
   \`\`\`
3. **Instalar Cypress**:
   \`\`\`bash
   npm install cypress --save-dev
   \`\`\`
          `, 'setup', 2);
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  app.get('/api/tools', (req, res) => {
    const tools = db.prepare('SELECT * FROM tools').all();
    res.json(tools);
  });

  app.get('/api/tools/:id', (req, res) => {
    try {
      const tool = db.prepare('SELECT * FROM tools WHERE id = ?').get(req.params.id);
      if (!tool) return res.status(404).json({ error: 'Tool not found' });
      
      const modules = db.prepare('SELECT * FROM modules WHERE tool_id = ? ORDER BY display_order ASC').all(req.params.id);
      res.json({ ...tool, modules });
    } catch (e: any) {
      console.error('API Error:', e);
      res.status(500).json({ error: e.message });
    }
  });

  app.post('/api/tools', (req, res) => {
    const { id, name, description, icon, category } = req.body;
    try {
      db.prepare('INSERT INTO tools (id, name, description, icon, category) VALUES (?, ?, ?, ?, ?)')
        .run(id, name, description, icon, category);
      res.status(201).json({ id, name, description, icon, category });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.put('/api/tools/:id', (req, res) => {
    const { name, description, icon, category } = req.body;
    db.prepare('UPDATE tools SET name = ?, description = ?, icon = ?, category = ? WHERE id = ?')
      .run(name, description, icon, category, req.params.id);
    res.json({ id: req.params.id, name, description, icon, category });
  });

  app.delete('/api/tools/:id', (req, res) => {
    db.prepare('DELETE FROM tools WHERE id = ?').run(req.params.id);
    res.status(204).send();
  });

  // Module Routes
  app.post('/api/modules', (req, res) => {
    const { id, tool_id, title, content, parent_id, display_order } = req.body;
    db.prepare('INSERT INTO modules (id, tool_id, title, content, parent_id, display_order) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, tool_id, title, content, parent_id || null, display_order || 0);
    res.status(201).json({ id, tool_id, title, content, parent_id: parent_id || null, display_order: display_order || 0 });
  });

  app.put('/api/modules/:id', (req, res) => {
    const { title, content, display_order } = req.body;
    db.prepare('UPDATE modules SET title = ?, content = ?, display_order = ? WHERE id = ?')
      .run(title, content, display_order, req.params.id);
    res.json({ id: req.params.id, title, content, display_order });
  });

  app.delete('/api/modules/:id', (req, res) => {
    db.prepare('DELETE FROM modules WHERE id = ?').run(req.params.id);
    res.status(204).send();
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
