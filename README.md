# Landing Page Moderna com CSS Grid, Flexbox e Animações

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)

Projeto prático do curso **[Landing Page Moderna com CSS Grid, Flexbox e Animações](https://destinodev.com/cursos/landing-page-css-grid-flexbox)** da plataforma DestinoDev.

## Sobre o Projeto

Uma landing page completa e profissional para um produto fictício de SaaS (DevFlow), construída com HTML semântico, CSS puro e JavaScript vanilla. Sem frameworks ou bibliotecas externas.

### Seções implementadas

- **Navbar** — responsiva com menu hamburger para mobile
- **Hero Section** — imagem de fundo, overlay gradiente e CTA
- **Features** — grid responsivo com cards animados (6 funcionalidades)
- **Pricing** — 3 planos com destaque visual no plano recomendado
- **Testimonials** — depoimentos de clientes em grid
- **Footer** — links, redes sociais e newsletter

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, Custom Properties, Animations, Transitions)
- JavaScript ES6+ (Intersection Observer, Event Listeners)
- GitHub Pages para deploy

## Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge)
- VS Code (recomendado) com extensão **Live Server**
- Git (para deploy)
- Conta no GitHub (para publicar no GitHub Pages)

## Como executar

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/landing-page-css-grid-flexbox.git
cd landing-page-css-grid-flexbox
```

### 2. Abra com Live Server

No VS Code, clique com o botão direito em `index.html` e selecione **"Open with Live Server"**.

Ou abra diretamente no navegador:
```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

## Estrutura de Arquivos

```
landing-page-css-grid-flexbox/
├── index.html
├── css/
│   ├── reset.css          ← Reset CSS moderno
│   ├── variables.css      ← Design tokens (cores, fontes, espaçamentos)
│   ├── base.css           ← Estilos globais e utilitários
│   └── components/
│       ├── navbar.css     ← Navbar e menu hamburger
│       ├── hero.css       ← Hero section
│       ├── features.css   ← Seção de funcionalidades
│       ├── pricing.css    ← Cards de preços
│       ├── testimonials.css ← Depoimentos
│       └── footer.css     ← Rodapé
├── js/
│   └── main.js            ← Menu hamburger + Intersection Observer
├── assets/
│   └── images/            ← Imagens do projeto
├── .gitignore
└── README.md
```

## Conceitos CSS abordados

| Conceito | Onde é usado |
|----------|-------------|
| CSS Grid (auto-fit + minmax) | Features, Testimonials |
| CSS Grid Areas | Footer layout |
| Flexbox | Navbar, cards, botões |
| CSS Custom Properties | Todo o projeto |
| CSS Transitions | Hover em cards e botões |
| CSS Keyframe Animations | Entrada do Hero |
| clamp() | Tipografia fluida |
| backdrop-filter | Navbar sticky |
| Intersection Observer | Animações de scroll |

## Deploy no GitHub Pages

```bash
# 1. Inicialize o git
git init
git add .
git commit -m "feat: landing page completa"

# 2. Crie o repositório no GitHub e suba o código
git remote add origin https://github.com/SEU-USUARIO/landing-page-css-grid-flexbox.git
git branch -M main
git push -u origin main

# 3. Ative o GitHub Pages em Settings > Pages > main branch
```

Seu site estará em: `https://SEU-USUARIO.github.io/landing-page-css-grid-flexbox`

## Curso Completo

Acesse o curso com explicações detalhadas, aulas em vídeo e suporte:

👉 **[destinodev.com/cursos/landing-page-css-grid-flexbox](https://destinodev.com/cursos/landing-page-css-grid-flexbox)**

---

Feito com ❤️ por [DestinoDev](https://destinodev.com)
