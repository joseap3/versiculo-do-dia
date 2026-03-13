# 📖 Versículo do Dia — PWA

Aplicativo PWA instalável em Android, iOS, Windows e Linux.  
Funciona **100% offline** após o primeiro carregamento.

---

## 🚀 Como usar

### Opção 1 — Abrir direto no navegador (sem servidor)
Simplesmente abra o arquivo `index.html` em qualquer navegador moderno.  
> ⚠️ O service worker (offline) só funciona com servidor HTTP.

### Opção 2 — Servidor local simples (recomendado para instalar como PWA)

**Python (mais comum):**
```bash
cd versiculo-do-dia
python3 -m http.server 8080
```
Acesse: http://localhost:8080

**Node.js:**
```bash
npx serve .
```

**PHP:**
```bash
php -S localhost:8080
```

### Opção 3 — Via BibleStudy Pro AI
Se você já tem o servidor rodando em `http://localhost:5000`,  
coloque a pasta `versiculo-do-dia` dentro da pasta `public`:
```
public/
  versiculo-do-dia/
    index.html
    ...
```
Acesse: http://localhost:5000/versiculo-do-dia/

---

## 📲 Instalar como App

### Android (Chrome)
1. Abra no Chrome
2. Toque no menu (⋮) → "Adicionar à tela inicial"
3. Ou espere o banner aparecer no app

### iOS (Safari)
1. Abra no Safari (obrigatório)
2. Toque no botão Compartilhar (□↑)
3. Role e toque "Adicionar à Tela de Início"

### Windows / Linux (Chrome ou Edge)
1. Abra no Chrome ou Edge
2. Clique no ícone de instalação na barra de endereços (⊕)
3. Ou: Menu → "Instalar Versículo do Dia"

---

## ✨ Funcionalidades

- 📖 Versículo diferente automaticamente a cada dia
- ⏰ Relógio e data em tempo real no topo
- 🔄 Botão alterar — mude o versículo quando quiser
- 📋 Copiar — copia texto + referência
- ↗️ Compartilhar — usa a API nativa do dispositivo
- 🔊 Ouvir — leitura em voz alta (pt-BR)
- ⭐ Favoritos — salve seus versículos favoritos
- 📝 Anotações — escreva reflexões pessoais
- 🔍 Busca em tempo real — filtre por palavra ou tema
- 🕐 Histórico — todos os versículos dos últimos 90 dias
- 🔥 Sequência — rastreamento de dias consecutivos
- 📤 Exportar backup — arquivo .json
- 📥 Importar backup — restaurar dados
- 📖 Importar versículos — compatível com o Gerador de Versículos
- 🌙 Modo escuro / ☀️ Modo claro
- 📏 Tamanho de fonte ajustável
- 🌐 Offline total após primeiro acesso

---

## 📦 Compatibilidade com o Gerador de Versículos

Este app aceita os arquivos `.json` gerados pelo  
**Gerador de Versículos** (gerador-versiculos.html).

Para importar versículos:
1. Gere o arquivo no Gerador de Versículos
2. No app, vá em **Config → Importar versículos extras**
3. Selecione o arquivo `.json`
4. Os versículos são adicionados à rotação do dia

---

## 📁 Estrutura

```
versiculo-do-dia/
  index.html       — Interface principal
  app.js           — Lógica do aplicativo
  sw.js            — Service Worker (offline)
  manifest.json    — Configuração PWA
  icons/           — Ícones em todos os tamanhos
  README.md        — Este arquivo
```

---

Feito com ❤️ · Português Brasil · BibleStudy Pro AI
