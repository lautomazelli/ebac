# 🌎 Destino à Vista

Portal de viagens desenvolvido com **Next.js e React**, como parte de uma atividade prática do curso de Desenvolvimento Front-End da EBAC.

O projeto apresenta destinos turísticos de diferentes partes do mundo, com uma página inicial de apresentação e uma página dedicada à exploração dos destinos.

## Funcionalidades

- Página inicial com apresentação do portal.
- Listagem de destinos turísticos.
- Cards reutilizáveis com imagens, nomes e descrições.
- Navegação entre páginas.
- Layout compartilhado com cabeçalho e rodapé.
- Interface responsiva para diferentes dispositivos.

## Tecnologias utilizadas

- Next.js
- React
- JavaScript
- CSS Modules
- HTML5
- CSS3

## Prévia do projeto

### Página inicial
![Página inicial do Destino à Vista](./screenshots/home.png)

### Página de destinos
![Página de destinos](./screenshots/destinos.png)

### Versão mobile
![Versão mobile](./screenshots/mobile.png)


## Estrutura do projeto

```text
src/
├── app/
│   ├── destinos/
│   │   ├── page.js
│   │   └── page.module.css
│   ├── layout.js
│   ├── page.js
│   ├── page.module.css
│   └── globals.css
├── components/
│   ├── CardDestino/
│   └── Layout/
└── data/
    └── destinos.js
```

## Como executar o projeto

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd destino-a-vista
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse: http://localhost:3000

## Objetivo do exercício

Praticar a criação de páginas com Next.js, rotas baseadas em arquivos, componentes reutilizáveis, passagem de propriedades, renderização dinâmica com `map()`, navegação com `next/link` e estilização com CSS Modules.

---


Desenvolvido como parte dos estudos de Desenvolvimento Front-End na EBAC 💜