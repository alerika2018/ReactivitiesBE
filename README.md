# Things to do

Things to do is a full-stack activity management application for creating, viewing, editing, and deleting social activities. It demonstrates a separation between a React TypeScript client and a layered ASP.NET Core API, with SQL Server persistence and a React component-based interface.

## Features

- Browse activities with title, date, category, description, city, and venue
- View category-specific activity details
- Create and edit activities through a responsive form
- Delete activities from the dashboard
- Seed initial sample activities into the database
- Automatic database migration and initialization at API startup

## Tech Stack

### Frontend

| Technology     | Purpose                                                       |
| -------------- | ------------------------------------------------------------- |
| React 19       | Component-based user interface                                |
| TypeScript     | Static typing and safer application code                      |
| Vite           | Fast development server and production builds                 |
| React Router   | Client-side routing                                           |
| Material UI    | Responsive components and layout                              |
| Emotion        | Material UI styling support                                   |
| TanStack Query | API data fetching, caching, mutations, and cache invalidation |
| Axios          | HTTP client and API communication                             |
| ESLint         | Code quality and linting                                      |

### Backend

| Technology            | Purpose                                         |
| --------------------- | ----------------------------------------------- |
| ASP.NET Core          | REST API and dependency injection               |
| .NET 10               | Backend runtime and application framework       |
| Entity Framework Core | ORM, migrations, and database access            |
| SQL Server / LocalDB  | Activity data persistence                       |
| MediatR               | Command/query handlers through the CQRS pattern |
| AutoMapper            | Mapping configuration                           |

### Architecture

```text
client/       React + TypeScript user interface
API/          ASP.NET Core controllers and application startup
Application/  MediatR commands, queries, and application services
Domain/       Core activity entity
Persistence/  EF Core DbContext, migrations, and database seeding
```

The backend follows a modular, layered structure. API controllers translate HTTP requests into MediatR commands and queries, while application handlers coordinate domain and persistence operations.

## Getting Started

### Prerequisites

- Node.js and npm
- .NET 10 SDK
- SQL Server LocalDB or a compatible SQL Server instance
- Windows certificate support if running HTTPS locally

### 1. Configure the API

The development connection string is already configured for SQL Server LocalDB:

```json
"Server=(localdb)\\mssqllocaldb;Database=Reactivities;Trusted_Connection=true;"
```

### 2. Run the API

From the repository root:

```powershell
dotnet restore
dotnet run --project API
```

The API uses `https://localhost:5001`.

EF Core migrations are applied when the API starts. If the activity table is empty, the application seeds example activity records.

### 3. Run the client

```powershell
cd client
npm install
npm run dev
```

The client development environment is configured to call:

```text
https://localhost:5001/api
```

Open the Vite URL displayed in the terminal. The default Reactivities API CORS configuration permits requests from `http://localhost:3000` and `https://localhost:3000`.

## Project Scripts

From the `client` directory:

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite development server        |
| `npm run build`   | Type-check and create a production build |
| `npm run lint`    | Run ESLint                               |
| `npm run preview` | Preview the production build locally     |

## API Endpoints

| Method   | Endpoint               | Description           |
| -------- | ---------------------- | --------------------- |
| `GET`    | `/api/activities`      | Get all activities    |
| `GET`    | `/api/activities/{id}` | Get an activity by ID |
| `POST`   | `/api/activities`      | Create an activity    |
| `PUT`    | `/api/activities`      | Update an activity    |
| `DELETE` | `/api/activities/{id}` | Delete an activity    |

## Project Status

This project is actively developed as a portfolio learning application. Current work focuses on a complete activity-management experience built with .NET and React, with opportunities to add authentication, validation, real-time updates, and automated testing.
