# GuidevTech — Assistência Online

Site completo de assistência técnica online. Desenvolvido com HTML, CSS e JavaScript puros.

## Estrutura do Projeto

```
guidevtech/
├── index.html              # Página principal (landing page)
├── css/
│   ├── style.css           # Estilos principais
│   └── animations.css      # Animações e efeitos visuais
├── js/
│   ├── main.js             # Funcionalidades principais
│   ├── chat.js             # Widget de chat ao vivo
│   └── animations.js       # Animações extras (parallax, tilt)
├── pages/
│   └── dashboard.html      # Painel do cliente
└── assets/
    └── icons/              # Ícones e assets
```

## Funcionalidades

### Landing Page (index.html)
- ✅ Loader animado com barra de progresso
- ✅ Cursor customizado com seguidor suave
- ✅ Navbar responsiva com scroll spy e hambúrguer mobile
- ✅ Alternância de tema claro/escuro (salvo no localStorage)
- ✅ Hero section com canvas de partículas interativas
- ✅ Animações de revelação no scroll (IntersectionObserver)
- ✅ Contador animado de estatísticas
- ✅ Seção de serviços com cards e efeito glow no mouse
- ✅ Seção de como funciona (passo a passo)
- ✅ Seção de recursos/funcionalidades
- ✅ Tabela de preços com toggle mensal/anual
- ✅ Slider de depoimentos com auto-play e controles
- ✅ Formulário de contato com validação
- ✅ Footer completo com links e redes sociais
- ✅ Widget de chat ao vivo com bot de respostas
- ✅ Botão voltar ao topo
- ✅ Barra de progresso de scroll
- ✅ Marquee band animado
- ✅ Efeito parallax no hero
- ✅ Efeito tilt 3D no dashboard preview

### Painel do Cliente (pages/dashboard.html)
- ✅ Sidebar de navegação com múltiplas abas
- ✅ Dashboard com cards de estatísticas
- ✅ Tabela de tickets recentes
- ✅ Ações rápidas
- ✅ Feed de atividade recente
- ✅ Listagem completa de tickets
- ✅ Formulário para abrir novo ticket
- ✅ Gráficos de estatísticas (barras e progresso)
- ✅ Toggle de tema claro/escuro
- ✅ Topbar com busca e notificações

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, grid, flexbox, animações, keyframes)
- JavaScript ES6+ (sem dependências externas)
- Google Fonts (Syne + DM Sans)

## Como usar no VS Code

1. Abra a pasta `guidevtech/` no VS Code
2. Instale a extensão **Live Server** (ritwickdey.liveserver)
3. Clique com botão direito em `index.html` → "Open with Live Server"
4. O site abrirá automaticamente no navegador em `http://127.0.0.1:5500`

## Customização

### Cores (css/style.css)
Edite as variáveis CSS no `:root` para alterar as cores:
- `--accent`: Cor principal (ciano #00e5c8)
- `--accent2`: Cor secundária (azul #5b6ef4)
- `--accent3`: Cor terciária (rosa #f472b6)
- `--bg`, `--surface`, etc.: Cores de fundo

### Conteúdo
- Textos, preços e informações: edite diretamente no `index.html`
- Respostas do bot de chat: edite a função `getReply()` em `js/chat.js`
- Dados do painel: edite `pages/dashboard.html`

### Tipografia
Fontes importadas do Google Fonts:
- Display: **Syne** (títulos)
- Body: **DM Sans** (texto corrido)

Para trocar, edite o link no `<head>` e as variáveis `--font-display` e `--font-body`.

## Contato
- E-mail: contato@guidevtech.com.br
- WhatsApp: (00) 00000-0000
