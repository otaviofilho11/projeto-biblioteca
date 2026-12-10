# Sistema de Biblioteca

Projeto Full Stack desenvolvido para gerenciamento de uma biblioteca, permitindo o controle de usuários, livros e empréstimos.

## Tecnologias utilizadas

- **Back-end:** Node.js e Express
- **Banco de dados:** MySQL
- **Arquitetura:** MVC (Model-View-Controller)
- **Front-end:** HTML, CSS e JavaScript
- **Versionamento:** Git e GitHub

## Funcionalidades

- Cadastro e gerenciamento de usuários.
- Cadastro e gerenciamento de livros.
- Controle de estoque de livros.
- Registro de empréstimos.
- Registro de devoluções.
- Integração entre front-end, back-end e banco de dados.

## Banco de dados

O sistema utiliza um banco de dados relacional MySQL, com tabelas para:

- `usuarios`: armazenamento dos dados dos usuários.
- `livros`: cadastro e controle de estoque.
- `emprestimoLivro`: registro de empréstimos e devoluções, relacionado aos usuários e livros.

## Arquitetura

O back-end utiliza o padrão MVC para organizar o código e separar as responsabilidades da aplicação:

- **Models:** interação com o banco de dados.
- **Views:** interface da aplicação.
- **Controllers:** processamento das requisições e regras de negócio.
- **Routes:** definição dos endpoints da aplicação.

## Status do projeto

Em desenvolvimento.
