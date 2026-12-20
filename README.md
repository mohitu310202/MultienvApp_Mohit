# MultiEnv Ticket Management System

A full-stack application using Flask for both frontend and backend services, demonstrating environment-specific ticket management with Docker and Docker Compose.

## 1. Project Structure

```text
multienv/
├── docker-compose.yml
├── backend/
│   ├── dev/
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   ├── Dockerfile
│   │   └── .env
│   └── prod/
│       ├── app.py
│       ├── requirements.txt
│       ├── Dockerfile
│       └── .env
└── frontend/
    ├── app.py
    ├── requirements.txt
    ├── Dockerfile
    └── .env
```

## 2. Prerequisites

Make sure the following tools are installed and running:

- Docker Desktop
- Docker Compose
- Python (optional, for local development)
- curl or a web browser for testing endpoints

## 3. Environment Configuration

Configure separate environment variables for Development and Production environments.

### 3.1 Backend Development Environment (`backend/dev/.env`)

```env
PORT=3001
MONGO_URI=your_dev_mongodb_uri
```

### 3.2 Backend Production Environment (`backend/prod/.env`)

```env
PORT=3002
MONGO_URI=your_prod_mongodb_uri
```

## 4. Python Dependencies

Use the following dependencies in the respective `requirements.txt` files.

```text
flask==2.0.1
flask-cors==3.0.10
python-dotenv==0.19.0
pymongo==3.12.0
requests==2.26.0
```

## 5. Docker Multi-Environment Setup

Execute the following commands sequentially from the project root directory.

### Step 1: Create Docker Network

Create a custom Docker network to allow containers to communicate with each other.

```bash
docker network create multienv-network
```

### Step 2: Create Docker Volume

Create a persistent volume to store MongoDB data.

```bash
docker volume create mongo_data
```

![Docker Network and Volume](<Screenshot 2026-12-20 172501.png>)

### Step 3: Run MongoDB Container

Start the MongoDB container using the custom network and persistent volume.

```bash
docker run -d --name mongo --network multienv-network -p 27017:27017 -v mongo_data:/data/db mongo:7
```

### Step 4: Build and Start Containers

Build Docker images and start all services in detached mode using Docker Compose.

```bash
docker compose up --build -d
```

![Docker Compose](<Screenshot 2026-12-20 173235.png>)

### Step 5: Verify Running Containers

Check all currently running Docker containers.

```bash
docker ps
```

![Docker Containers](<Screenshot 2026-12-20 174429.png>)

![Docker Containers](<Screenshot 2026-12-20 174441.png>)

### Step 6: Stop and Remove Containers

Stop and remove containers and networks created by Docker Compose.

```bash
docker compose down
```

**Note:** Named volumes are retained by default unless the `-v` option is specified.

## 6. Accessing the Application

Once all containers are running, access the application using the following URLs.

| Service | Environment | URL |
|---|---|---|
| Frontend | Main Application | http://localhost:3000 |
| Backend | Development | http://localhost:3001 |
| Backend | Production | http://localhost:3002 |

## 7. Testing Endpoints

### 7.1 Frontend Service

**Base URL:**

http://localhost:3000

Application screenshots:

![Frontend Application](<Screenshot 2026-12-20 173116.png>)

![Frontend Application](<Screenshot 2026-12-20 175416.png>)

![Frontend Application](<Screenshot 2026-12-20 175436.png>)

### 7.2 Backend Development Environment

**Base URL:**

http://localhost:3001

**Tickets API Endpoint:**

http://localhost:3001/api/tickets

![Development Backend](<Screenshot 2026-12-20 173130.png>)

### 7.3 Backend Production Environment

**Base URL:**

http://localhost:3002

**Tickets API Endpoint:**

http://localhost:3002/api/tickets

![Production Backend](<Screenshot 2026-12-20 173139.png>)

## 8. Docker Compose Commands Reference

| Command | Description |
|---|---|
| `docker compose up` | Start services |
| `docker compose up --build -d` | Build images and start services in detached mode |
| `docker compose down` | Stop and remove Compose containers and networks |
| `docker compose ps` | List Compose services and their status |
| `docker compose logs` | View service logs |
| `docker compose run <service-name>` | Run a one-off command in a service |
| `docker ps` | List running containers |
| `docker network ls` | List Docker networks |
| `docker volume ls` | List Docker volumes |

## 9. Security Considerations

- Never commit `.env` files to version control.
- Use separate MongoDB databases for Development and Production.
- Implement proper authentication and authorization.
- Configure secure HTTP headers.
- Avoid exposing database ports publicly in production.
- Use environment variables or Docker secrets to manage sensitive credentials.

## 10. Project Objectives

This project demonstrates practical implementation of:

- Docker containerization.
- Docker custom networking.
- Docker persistent volumes.
- Docker Compose multi-service deployment.
- Development and Production environment separation.
- Flask frontend and backend services.
- MongoDB integration.
- REST API endpoint testing.
- Container lifecycle management.

---

**Technology Stack:** Python | Flask | MongoDB | Docker | Docker Compose | REST API