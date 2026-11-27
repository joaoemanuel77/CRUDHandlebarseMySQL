# 📚 Biblioteca · CRUD com Handlebars e MySQL

Aplicação web para cadastrar, consultar, editar e excluir livros de uma biblioteca. O projeto foi desenvolvido como atividade da disciplina de **Programação para a Internet (PPI)** no **IFRN – Campus Macau**.

| Identificação | Informação |
| --- | --- |
| Professor | Tiago de Oliveira Barreto |
| Estudante | Phelipy J |
| Turma | 4INF.1M (TPI) |

## 📦 O que instalar

- [Node.js](https://nodejs.org/pt-br/download), com o **npm**, para instalar as dependências e executar o projeto.
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/), para criar o banco e armazenar os livros.
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) (opcional), para executar o arquivo SQL pela interface gráfica.

Abra o terminal na pasta do projeto, onde está o `package.json`, e instale as dependências:

```bash
npm install
```

| Dependência | Função no projeto |
| --- | --- |
| `express` | Cria o servidor, registra as rotas e serve os arquivos CSS. |
| `express-handlebars` | Renderiza as páginas e aplica o layout compartilhado. |
| `mysql2` | Conecta a aplicação ao MySQL e executa as consultas SQL. |
| `dotenv` | Carrega as configurações do arquivo `.env`. |
| `nodemon` | Reinicia o servidor quando os arquivos monitorados são alterados. |

## 🗄️ Configuração do banco

1. Inicie o MySQL e conecte-se com seu usuário.
2. Se o banco `biblioteca` ainda não existir, crie-o:

   ```sql
   CREATE DATABASE IF NOT EXISTS biblioteca;
   ```

3. Abra e execute o arquivo `banco.sql` no MySQL para criar a tabela `livros` e carregar os registros de exemplo. Para conferir a importação, execute `SELECT * FROM biblioteca.livros;`.

Crie um arquivo **`.env`** na mesma pasta de `index.js`. Preencha com os dados da sua instalação:

```dotenv
DB_HOST=localhost
DB_USER=root
DB_PASSWORD="sua_senha_do_mysql"
DB_NAME=biblioteca
```

| Variável | O que informar |
| --- | --- |
| `DB_HOST` | Endereço do servidor MySQL. Use `localhost` se ele estiver na mesma máquina. |
| `DB_USER` | Seu usuário do MySQL, por exemplo `root`. |
| `DB_PASSWORD` | A senha desse usuário. Se ele estiver configurado sem senha, use `DB_PASSWORD=`. |
| `DB_NAME` | O nome do banco que contém a tabela `livros`. Neste projeto, use `biblioteca`. |

O `dotenv` carrega o arquivo `.env` antes de o código acessar `process.env`. O `index.js` usa esses valores para criar a conexão e repassa a mesma conexão às rotas de acervo e cadastro:

```js
require('dotenv').config();

const conn = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
```

Mantenha o `.env` fora do repositório, pois ele contém a senha do banco.

## ▶️ Como executar

No `package.json`, inclua a linha abaixo dentro de `"scripts"`. Se o script `test` já estiver lá, mantenha a vírgula entre as duas entradas.

```json
"start": "nodemon ./index.js localhost 3000"
```

Com o MySQL iniciado, rode:

```bash
npm start
```

Abra [http://localhost:3000](http://localhost:3000). No `index.js` do projeto, a porta do servidor é definida por `const port = 3000;`.

## 📖 Páginas e operações

| Página | Endereço | O que você pode fazer |
| --- | --- | --- |
| Início | `/` | Abrir a página inicial da biblioteca. |
| Acervo | `/acervo` | Consultar, editar e excluir livros cadastrados. |
| Adicionar livro | `/create` | Cadastrar um livro pelo botão no cabeçalho. Após salvar, a aplicação volta ao acervo. |

## 📁 Organização do projeto

| Caminho | Conteúdo |
| --- | --- |
| `index.js` | Configuração do Express, conexão com o MySQL e registro das rotas. |
| `routes/acervo.js` | Rotas de listagem, edição e exclusão. |
| `routes/create.js` | Rotas para abrir e enviar o formulário de cadastro. |
| `views/layouts/main.handlebars` | Layout compartilhado com cabeçalho e rodapé. |
| `views/home.handlebars`, `views/acervo.handlebars` e `views/create.handlebars` | Templates das três páginas. |
| `public/css/style.css` | Estilos gerais e imports de `home.css`, `acervo.css` e `create.css`. |
| `banco.sql` | Script de criação da tabela e dos dados de exemplo. |
| `package.json` e `package-lock.json` | Scripts, dependências e versões resolvidas pelo npm. |

Licença declarada no `package.json`: ISC.
