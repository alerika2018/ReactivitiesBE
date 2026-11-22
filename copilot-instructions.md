# Project Context: Reactivities

This is a full-stack social events application built with **.NET** (Backend) and **React + TypeScript** (Frontend), following **Clean Architecture** and **CQRS** principles.

## Backend Architecture (.NET)
- **Domain:** Contains core entities (e.g., `Activity`, `AppUser`) with zero external dependencies.
- **Application:** Contains business logic, CQRS handlers, DTOs, mapping profiles, and validators.
  - Use **MediatR** (`IRequest`, `IRequestHandler`) separating `Queries` (read) and `Commands` (write).
  - Always return standardized `Result<T>` objects from handlers instead of throwing exceptions for expected business logic failures.
  - Use **FluentValidation** for validating command inputs.
  - Use **AutoMapper** (`MappingProfiles`) to map between Domain entities and DTOs.
- **Persistence:** Contains `DataContext` (Entity Framework Core), database configurations, migrations, and seed data.
- **API:** Contains thin controllers inheriting from `BaseApiController` that delegate all work to MediatR (`Mediator.Send(...)`) and handle `Result<T>` responses via `HandleResult`.
- **Infrastructure:** Contains external services like JWT token generation (`TokenService`), user accessor (`IUserAccessor`), and Cloudinary photo uploads.

## Coding Conventions (C#)
- Prefer `async/await` for all database and I/O operations, passing `CancellationToken` where applicable.
- Keep API controllers free of business logic.
- Use primary constructors or standard dependency injection cleanly.

## Frontend Conventions (React + TypeScript)
- Use functional components with strict **TypeScript** interfaces/types (`src/app/models`).
- Manage global state using **MobX** stores (`src/app/stores`) and access them via `useStore()`.
- Centralize API calls using **Axios** (`src/app/api/agent.ts`).
- Use **Semantic UI** / **React Hook Form** / **Yup** (or Zod) according to the existing component patterns.
