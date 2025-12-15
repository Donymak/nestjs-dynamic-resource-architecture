# NestJS Dynamic Resource Architecture
**Architectural Proof of Concept: Abstracted Backend Engine**

This repository serves as a technical demonstration of a highly abstracted, generic backend architecture built with NestJS. It explores a "Configuration over Implementation" pattern designed to reduce code duplication in large-scale enterprise systems requiring high consistency across numerous resources.

## Concept & Purpose
In standard enterprise applications, developers often repeat the same patterns (Controller → Service → Repository) for dozens of similar entities. This project demonstrates an alternative architectural approach: a **Dynamic Resource Engine**.

By utilizing TypeScript Generics, Mixins, and Factory Patterns, this architecture allows developers to define a resource through a strictly typed configuration contract. The system then mechanically generates the necessary REST endpoints, service layers, and Swagger documentation at runtime.

## Key Architectural Features

### 1. Abstracted Resource Generation
The core focus is minimizing the surface area for human error in repetitive tasks. Instead of manually scaffolding CRUD layers for every new entity, resources are defined via an Options file. This accelerates development speed significantly for systems with high entity counts (50+) while ensuring every endpoint adheres to the same validation and serialization standards.

### 2. Strict TypeScript Implementation
The system relies heavily on advanced TypeScript features (Generics, Conditional Types) to ensure that the abstraction does not sacrifice type safety. Inputs, outputs, and query filters are inferred directly from the Entity definitions, ensuring that the development experience remains type-aware despite the dynamic nature of the code.

### 3. Enforced Multi-Tenancy
Data isolation is handled at the architectural level rather than the implementation level. The generic service layer enforces tenant scoping (e.g., Company/Branch isolation) automatically. This reduces the risk of developers accidentally exposing cross-tenant data when writing custom business logic.

### 4. Automated API Documentation
The system ensures that API documentation (OpenAPI/Swagger) never drifts from the actual implementation. Response types, validation rules, and serialization groups are introspected from the configuration, creating a living contract that updates automatically as the code evolves.

## Project Structure
The codebase is organized into a core library and a reference implementation.

### Core Library (`libs/core`)
Contains the agnostic engine logic. This layer is decoupled from specific business rules.
*   **Dynamic Modules**: Factories that instantiate providers based on configuration.
*   **Abstract Services**: Generic implementation of data access patterns.
*   **Security Layer**: Reusable guards and interceptors for ACL and context handling.

### Implementation Reference (`src`)
A sample implementation demonstrating how the engine is consumed in a real-world context (a simplified SaaS platform).
*   **Companies**: Demonstrates the root tenant container.
*   **Admins**: Demonstrates extending the generic service to add specific logic (e.g., password hashing).
*   **Projects**: Demonstrates nested resources and strict tenant isolation.

## Technology Stack
*   **Framework**: NestJS (Fastify Adapter)
*   **Database**: TypeORM
*   **Language**: TypeScript 5.x (Strict Mode enabled)
*   **Testing**: Jest

## Setup & Usage

### Installation
```bash
npm install
```

### Running the Application
```bash
npm run start:dev
```
The API documentation is available at `/docs`.

## Review Guide
To understand the abstraction mechanics, it is recommended to review the files in the following order:

1.  **Configuration**: `src/companies/company.options.ts` - Shows how a module is defined without boilerplate.
2.  **Extension**: `src/admins/admins.service.ts` - Shows how to inject custom logic (hooks) into the generic flow.
3.  **Core Logic**: `libs/core` - Contains the factory logic and generic providers.

## License
MIT
