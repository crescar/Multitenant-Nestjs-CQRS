
# Multitenant CQRS API with NestJS

This project is an API developed with NestJS that implements a multitenant architecture and the CQRS pattern. It allows you to manage multiple tenants (clients) in an isolated way, using PostgreSQL as the database and TypeORM for entity management.

## Main Features

- **Multitenancy:** Each request includes a `x-tenant-id` header that determines the tenant and its database connection.
- **CQRS:** Separation of commands and queries using NestJS's CQRS module.
- **TypeORM:** ORM for entity management and dynamic connections per tenant.
- **Interceptors and Filters:** Standardized responses and global error handling.
- **Swagger:** Interactive documentation with support for the `x-tenant-id` header.
- **Docker:** PostgreSQL database initializable via Docker Compose.

## Project Structure

```
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   └── user/
│       ├── user.controller.ts
│       ├── user.module.ts
│       ├── user.service.ts
│       ├── dto/
│       ├── commands/
│       └── queries/
├── libs/
│   └── common/
│       ├── common.module.ts
│       ├── database/
│       ├── filters/
│       ├── interceptors/
│       ├── providers/
│       └── utils/
├── initialDB/
│   └── init.sql
├── docker-compose.yml
├── .env
└── README.md
```

## Installation and Running

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd multitenact
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables:**
   Edit the `.env` file with your credentials and encryption keys.

4. **Start the database with Docker:**
   ```bash
   docker-compose up -d
   ```

5. **Run the NestJS application:**
   ```bash
   npm run start:dev
   ```

6. **Access Swagger documentation:**
   - URL: `http://localhost:3000/api`
   - Use the "Authorize" button to enter the `x-tenant-id` header.

## Basic Usage

- All requests must include the `x-tenant-id` header to identify the tenant.
- User endpoints allow you to create and query users per tenant.
- The system uses interceptors for standard responses and filters for error handling.

## Architecture

- **CQRS:** Commands and queries are managed in separate folders, facilitating scalability and maintainability.
- **Providers:** Database connections are dynamically resolved per tenant using request-scoped providers.
- **Interceptors and Filters:** Uniform responses and errors throughout the API.

## Useful Scripts

- `npm run start:dev` — Runs the API in development mode.
- `docker-compose up -d` — Starts the PostgreSQL database.

## License

MIT
