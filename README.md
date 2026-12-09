# Taskflow – Full-Stack Todo Application

Taskflow is a full-stack task management application built using React, Spring Boot and PostgreSQL.

This project is part of my full-stack software engineering learning journey, focusing on frontend development, REST API design, database management, authentication and practical software engineering principles.

## Technology Stack

### Frontend

- React
- JavaScript
- Vite
- CSS
- Nano ID
- npm

### Backend

- Java 25
- Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- JWT Authentication
- Hibernate
- Lombok
- Jakarta Bean Validation
- SpringDoc OpenAPI
- Maven

### Database

- PostgreSQL – Application database
- H2 – Automated testing

### Development Tools

- Git and GitHub
- IntelliJ IDEA
- Visual Studio Code
- Swagger UI
- Postman

## Project Structure

```text
fullstack-todo-app/
├── backend/
│   ├── .mvn/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard/
│   │   │   ├── EmptyTask/
│   │   │   ├── Header/
│   │   │   ├── Sidebar/
│   │   │   ├── SummaryCard/
│   │   │   ├── TaskFilter/
│   │   │   ├── TaskItem/
│   │   │   ├── TaskList/
│   │   │   └── TaskSummary/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
├── .gitattributes
└── README.md
```

The project follows a monorepo structure, maintaining the frontend and backend independently within the same Git repository.

## System Architecture

```text
React Frontend
      |
      | REST API / JSON (Planned Integration)
      |
Spring Boot Backend
      |
      ├── Controller Layer
      ├── Service Layer
      ├── Repository Layer
      └── Spring Security / JWT
      |
PostgreSQL Database
```

The frontend and backend are currently maintained as separate applications. Full API integration is planned.

## Features

### Frontend

- [x] Component-based dashboard
- [x] Sidebar navigation UI
- [x] Reusable React components
- [x] Dynamic task rendering
- [x] Task completion and pending status
- [x] Dynamic task summary counts
- [x] Delete task functionality
- [x] Empty state UI
- [x] Controlled checkbox inputs
- [ ] Create new tasks
- [ ] Edit existing tasks
- [ ] Search tasks
- [ ] Filter tasks
- [ ] Authentication interface
- [ ] Backend API integration
- [ ] Loading and error handling
- [ ] Responsive design improvements

### Backend

- [x] REST API development
- [x] CRUD operations
- [x] PostgreSQL integration
- [x] Spring Data JPA and Hibernate
- [x] Request validation
- [x] Pagination
- [x] Swagger and OpenAPI documentation
- [x] Spring Security configuration
- [x] JWT authentication implementation
- [x] Automated test infrastructure
- [ ] Improved exception handling
- [ ] Request and response DTOs
- [ ] Consistent API response structure
- [ ] Review account management and task ownership
- [ ] Production-ready security configuration
- [ ] Database migrations

## API Endpoints

### Todo Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/hello` | Returns a greeting |
| POST | `/api/v1/todo/create` | Creates a new task |
| GET | `/api/v1/todo` | Retrieves all tasks |
| GET | `/api/v1/todo/{id}` | Retrieves a task by ID |
| GET | `/api/v1/todo/page?page=0&size=20` | Retrieves paginated tasks |
| PUT | `/api/v1/todo/{id}` | Updates an existing task |
| DELETE | `/api/v1/todo/{id}` | Deletes a task |

The Todo title and description must contain non-whitespace text. Request validation is implemented using `@NotBlank` and `@Valid`.

Pagination uses zero-based page numbering.

Authentication-related endpoints and requirements are defined in the backend authentication controller and security configuration.

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- JDK compatible with Java 25
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/AshfakAhmath/fullstack-todo-app.git
cd fullstack-todo-app
```

### 2. Configure the Database

Create a PostgreSQL database named `todo`, or use another database name and configure the database URL accordingly.

Database connection settings can be supplied through environment variables or a local configuration file.

Create the following file if required:

```text
backend/src/main/resources/application-local.properties
```

Example database configuration:

```properties
DB_URL=jdbc:postgresql://localhost:5432/todo
DB_USERNAME=postgres
DB_PASSWORD=your_database_password
```

Configure authentication credentials and JWT-related settings according to the backend configuration.

The local configuration file is excluded from Git.

Never commit real database passwords, authentication credentials, JWT secrets or other sensitive configuration values.

Hibernate uses automatic schema updates for the current learning environment. Production database migrations are planned for future development.

### 3. Run the Backend

From the repository root, open a terminal:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The backend application runs at:

```text
http://localhost:8090
```

### 4. Run the Frontend

From the repository root, open a separate terminal:

```bash
cd frontend
npm ci
npm run dev
```

The frontend normally runs at:

```text
http://localhost:5173
```

Use the URL displayed by Vite if the default port is unavailable.

The frontend currently uses local React state and sample task data. It does not yet communicate with the Spring Boot API.

## API Documentation

Swagger UI and OpenAPI are available through SpringDoc.

| Resource | URL |
|---|---|
| Swagger UI | http://localhost:8090/swagger-ui/index.html |
| OpenAPI JSON | http://localhost:8090/v3/api-docs |

Access to these resources depends on the current Spring Security configuration.

## Authentication and Security

The backend contains Spring Security configuration, authentication controllers, JWT utilities and a JWT filter.

Security-related functionality is being developed as part of the learning process.

Important security considerations:

- Keep credentials and JWT secrets outside version control.
- Use HTTPS in production.
- Review authentication and authorization rules before deployment.
- Configure CORS appropriately during frontend integration.
- Review token handling, session behaviour and CSRF protection.
- Verify that users can access only authorized resources.

The current implementation is intended for learning and local development rather than production use.

## Testing and Build Verification

### Backend

Run automated tests:

```powershell
cd backend
.\mvnw.cmd clean test
```

Compile the backend:

```powershell
.\mvnw.cmd compile
```

The backend includes application context and API integration tests. Test configuration uses H2 and dedicated test settings.

### Frontend

Build the frontend:

```bash
cd frontend
npm ci
npm run build
```

Run ESLint:

```bash
npm run lint
```

Frontend functionality is currently verified through manual testing and code review.

## Software Engineering Practices

This project follows an incremental development approach:

1. Requirement analysis
2. Component and architecture planning
3. Project setup
4. Static UI development
5. Dynamic data rendering
6. State management
7. Feature implementation
8. Code review and refactoring
9. Testing
10. Backend integration

Git feature branches and pull requests are used to maintain an organized development workflow.

## Learning Objectives

### Frontend Development

- React component architecture
- Props and component communication
- State management
- Controlled components
- Conditional rendering
- Immutable state updates
- Form handling
- REST API integration

### Backend Development

- Layered application architecture
- Dependency injection
- RESTful API design
- Object-relational mapping
- Database relationships
- Request validation
- Exception handling
- Authentication and authorization
- Automated testing

### Software Engineering

- Independent problem-solving
- Clean and maintainable code
- Version control
- Code review
- Debugging
- Incremental feature development

## Development Status

**Currently under active development.**

The backend was initially developed while learning Spring Boot through a guided course. The React frontend is being developed independently through feature-based implementation, code review and refactoring.

The next major milestone is completing the frontend task management functionality and integrating it with the Spring Boot REST API.

## Author

**Ashfak Ahmath**

Information Technology and Management Undergraduate  
University of Moratuwa, Sri Lanka

Aspiring Java Full-Stack Software Engineer

GitHub: [AshfakAhmath](https://github.com/AshfakAhmath)