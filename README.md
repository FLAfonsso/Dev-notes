# 📝 DevNotes

Aplicação web de notas feita com **HTML, CSS e JavaScript puro**. É possível criar, editar, fixar, duplicar, excluir, buscar e exportar notas em CSV. Os dados ficam salvos no navegador através do `localStorage`.

## 📸 Preview

> Adicione aqui um print ou GIF do projeto.
>
> `![DevNotes](./assets/preview.png)`

## 🚀 Funcionalidades

- ✅ Adicionar notas (botão "+" ou tecla **Enter**)
- ✏️ Editar o conteúdo da nota diretamente no card, com salvamento automático
- 📌 Fixar notas importantes (ficam no topo e com destaque visual)
- 📄 Duplicar uma nota
- ❌ Excluir uma nota
- 🔍 Buscar notas em tempo real (ignora maiúsculas e minúsculas)
- 📥 Exportar todas as notas em arquivo `.csv`
- 💾 Persistência dos dados com `localStorage`

## 🛠️ Tecnologias

- HTML5
- CSS3 (Flexbox e CSS Grid)
- JavaScript (ES6+)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

## 📂 Estrutura do projeto

```
Dev-notes/
├── css/
│   └── styles.css
├── js/
│   └── scripts.js
├── index.html
└── README.md
```

## ▶️ Como executar

1. Clone o repositório:

```bash
git clone https://github.com/FLAfonsso/Dev-notes.git
```

2. Entre na pasta do projeto:

```bash
cd Dev-notes
```

3. Abra o arquivo `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

Não é necessário instalar dependências.

## 📖 Como usar

1. Digite o texto no campo **"O que deseja anotar?"** e clique em **+** (ou aperte Enter).
2. Edite o texto da nota clicando nela.
3. Use os ícones da nota:
   - 📌 **Pin**: fixa ou desafixa a nota
   - ❌ **X**: exclui a nota
   - 📄 **Duplicar**: cria uma cópia da nota
4. Use o campo de busca no topo para filtrar as notas.
5. Clique em **Exportar CSV** para baixar suas notas.

## 🧠 O que aprendi

- Manipulação do DOM (`createElement`, `appendChild`, `replaceChildren`)
- Eventos (`click`, `keyup`, `keydown`)
- Persistência de dados com `localStorage` e `JSON`
- Filtragem e ordenação de arrays (`filter`, `find`, `sort`)
- Geração e download de arquivos CSV pelo navegador
- Depuração de erros com o console do navegador

## 👨‍💻 Autor

**Pedro Afonso**

- GitHub: [@FLAfonsso](https://github.com/FLAfonsso)
- LinkedIn: [Pedro Afonso](https://www.linkedin.com/in/pedro-afonso-b9582b386)
