# Full-stack SSO Work Monorepo

This repository provides a structured monorepo implementation for Single Sign-On (SSO) functionality tailored for full-stack applications. It is designed to provide a seamless and modular structure to manage SSO workflows across various services and applications.

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Installation](#installation)
6. [Usage](#usage)
7. [Development](#development)
8. [Contributing](#contributing)
9. [License](#license)

---

## Overview

The **Full-stack SSO Work Monorepo** is a comprehensive solution for managing Single Sign-On (SSO) workflows in full-stack applications. It simplifies the integration of SSO into projects by providing a modular and scalable codebase. This monorepo allows developers to maintain and deploy both frontend and backend services within a single repository.

### Key Objectives
- Centralized authentication management.
- Streamlined development and deployment of SSO workflows.
- Scalability for applications with multiple microservices.

---

## Features

- **Modular Design**: Easy to extend and maintain with a structured monorepo layout.
- **SSO Support**: Includes pre-configured Single Sign-On providers (e.g., Google, Azure AD, Okta).
- **TypeScript-based**: Ensures type safety and modern JavaScript practices.
- **Dockerized Deployment**: Simplifies deployment and testing with Docker.
- **Cross-platform Compatibility**: Works across various environments and platforms.

---

## Tech Stack

This project uses the following technologies:

- **Frontend**: 
  - Language: TypeScript
  - Framework: (e.g., React or Angular)
- **Backend**:
  - Language: TypeScript
  - Framework: Node.js with Express
- **Authentication**:
  - Library: Passport.js
  - Protocols: OAuth2, OpenID Connect
- **Database**:
  - MongoDB or PostgreSQL (depending on configuration)
- **Containerization**:
  - Docker
- **Testing**:
  - Jest (for unit/integration testing)

---

## Project Structure

The repository is organized as follows:

```
full-stack-sso-work-monorepo/
├── apps/
│   ├── frontend/         # Frontend application
│   ├── backend/          # Backend application
├── packages/
│   ├── shared/           # Shared utilities and libraries
│   ├── auth/             # Authentication logic (SSO integrations)
├── docker/               # Docker configurations
├── .github/              # GitHub workflows and issue templates
├── docs/                 # Documentation files
├── tests/                # End-to-end and integration tests
├── package.json          # Root package.json for dependency management
└── README.md             # Project documentation
```

---

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [Docker](https://www.docker.com/)
- [Yarn](https://yarnpkg.com/) (preferred package manager)

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/sisovin/full-stack-sso-work-monorepo.git
   cd full-stack-sso-work-monorepo
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Setup environment variables:
   Create a `.env` file in the root directory and configure it based on the provided `.env.example` file.

4. Start services (using Docker):
   ```bash
   docker-compose up
   ```

---

## Usage

### Running Locally
To run the application locally:

1. Start the backend:
   ```bash
   cd apps/backend
   yarn start
   ```

2. Start the frontend:
   ```bash
   cd apps/frontend
   yarn start
   ```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:4000`.

### Environment Variables
Ensure the `.env` file contains the required keys:
- `SSO_CLIENT_ID`
- `SSO_CLIENT_SECRET`
- `SSO_REDIRECT_URI`
- `DATABASE_URL`

---

## Development

### Code Formatting
This project uses **Prettier** and **ESLint** for code formatting and linting. Run the following to fix linting issues:
```bash
yarn lint --fix
```

### Tests
To run tests:
```bash
yarn test
```

---

## Contributing

We welcome contributions to the **Full-stack SSO Work Monorepo**! To contribute:

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git commit -m "Add your message here"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a Pull Request.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Contact

For questions or support, please contact the repository owner at [sisovin](https://github.com/sisovin).

---
