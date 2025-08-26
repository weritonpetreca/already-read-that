# Already Read That

Este é o projeto "Already Read That", desenvolvido como parte do curso "Scrum e Extreme Programming (XP) Aplicados ao Desenvolvimento Ágil de Software" do Coursera. A aplicação é um sistema de gamificação para rastreamento de leitura de livros, com uma temática inspirada no universo de The Witcher. Nele, usuários ("Witchers") podem registrar os livros que leram, ganhar pontos de experiência (XP) e conquistar troféus.

## ✨ Funcionalidades

- **Autenticação de Usuários:** Sistema simples de login para os "Witchers".
- **Listagem de Livros:** Consulta da lista de livros disponíveis no sistema.
- **Registro de Leitura:** Permite que um usuário marque um livro como lido.
- **Sistema de Gamificação:**
  - **Pontos de Experiência (XP):** Ganho de XP com base no número de páginas do livro lido.
  - **Troféus:** Conquista de troféus ao ler 5 livros do mesmo gênero (ex: "Master of Alchemy").
- **Leaderboard:** Exibição dos 10 usuários com mais pontos de experiência.

## 🛠️ Tecnologias Utilizadas

- **Backend:** Java 21, Spring Boot 3.5.5
- **Frontend:** Angular 20
- **Acesso a Dados:** Spring Data JPA
- **Banco de Dados:** H2 (em memória)
- **Build Tool:** Maven
- **Utilitários:** Lombok
- **Testes:** JUnit 5, Mockito

## 🚀 Como Executar

### Pré-requisitos
- JDK 21 ou superior
- Apache Maven 3.x
- Node.js e npm/yarn (para o frontend)

### Passos para o Backend

1. **Clone o repositório:**
   ```bash
   git clone <https://github.com/weritonpetreca/already-read-that>
   ```

2. **Navegue até a pasta do backend:**
   ```bash
   cd already-read-that/grimoire-backend
   ```

3. **Execute a aplicação com o Maven:**
   ```bash
   mvn spring-boot:run
   ```

A aplicação backend estará disponível em `http://localhost:8080`.

### Passos para o Frontend

1. **Abra um novo terminal** e navegue até a pasta do frontend:
   ```bash
   cd already-read-that/grimoire-frontend
   ```

2. **Instale as dependências do projeto:**
   ```bash
   npm install
   ```

3. **Execute o servidor de desenvolvimento:**
   ```bash
   ng serve
   ```

A aplicação frontend estará disponível em `http://localhost:4200`. Ela se conecta diretamente à API do backend, que precisa estar em execução.

## 🔌 Endpoints da API

A seguir estão os principais endpoints disponíveis na API.

### Autenticação

#### `POST /api/auth/login`
Autentica um usuário e retorna seus dados se as credenciais estiverem corretas.

**Request Body:**
```json
{
  "name": "Geralt",
  "password": "triss_merigold_is_cool"
}
```

### Livros

#### `GET /api/books`
Retorna a lista de todos os livros cadastrados.

#### `GET /api/books/{id}`
Retorna os detalhes de um livro específico pelo seu ID.

### Witchers

#### `GET /api/witcher/{id}`
Retorna o perfil completo de um Witcher, incluindo livros lidos e troféus.

#### `POST /api/witcher/{witcherId}/sign-as-read/{bookId}`
Registra que um Witcher leu um determinado livro. Esta ação atualiza os pontos de XP e pode conceder troféus.

#### `GET /api/witcher/ranking`
Retorna uma lista com os 10 Witchers com a maior pontuação de XP (leaderboard), em ordem decrescente.

## 🗃️ Acesso ao Banco de Dados (H2 Console)

Durante a execução, é possível acessar o console do banco de dados em memória para inspecionar as tabelas e dados.

- **URL:** `http://localhost:8080/h2-console`
- **JDBC URL:** `jdbc:h2:mem:grimoriodb`
- **User Name:** `sa`
- **Password:** `aVeryStrongDevPassword!2024`

## 📂 Estrutura do Projeto (Monorepo)

O projeto está organizado em um formato de monorepo, separando claramente o backend do frontend.

```plaintext
.
├── grimoire-backend/         # Contém todo o código do backend (Spring Boot)
│   ├── src/
│   └── pom.xml
│
├── grimoire-frontend/       # Contém todo o código do frontend (Angular)
│   ├── src/
│   ├── angular.json
│   └── package.json
│
└── README.md                 # Este arquivo
```