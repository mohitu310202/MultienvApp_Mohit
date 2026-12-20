# MultiEnv Ticket Management System

A full-stack application using Flask for both frontend and backend services, demonstrating environment-specific ticket management.

## Project Structure

```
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

## Environment Configuration

### Backend Development Environment (.env)
```
PORT=3001
MONGO_URI=your_dev_mongodb_uri
```

### Backend Production Environment (.env)
```
PORT=3002
MONGO_URI=your_prod_mongodb_uri
```



### Requirements
```
flask==2.0.1
flask-cors==3.0.10
python-dotenv==0.19.0
pymongo==3.12.0
requests==2.26.0
```



### Using Docker Compose
```bash
docker-compose up
```

## Accessing the Application

- Frontend: http://localhost:3000/
- Development Environment: http://localhost:3001/dev
- Production Environment: http://localhost:3002/prod



## Security Considerations

- Never commit `.env` files to version control
- Use different MongoDB databases for dev and prod
- Implement proper authentication
- Use secure headers


Prerequisites
Docker and Docker Compose installed and running
curl or a web browser for testing endpoints


# Docker Multi-Environment Setup – Command Reference

## 1. Create Docker Network

Create a custom network to allow containers to communicate with each other.

```bash
docker network create multienv-network
```

## 2. Create Docker Volume

Create a persistent volume to store MongoDB data.

```bash
docker volume create mongo_data
```

![docker Network / volume](<Screenshot 2026-12-20 172501.png>)

## 3. Run MongoDB Container

Start MongoDB using the custom network and attach the persistent volume.

```bash
docker run -d --name mongo --network multienv-network -p 27017:27017 -v mongo_data:/data/db mongo:7
```

## 4. Build and Start Containers

Build Docker images and start all services in detached mode.

```bash
docker compose up --build -d
```

![docker compose](<Screenshot 2026-12-20 173235.png>)

## 5. Stop and Remove Containers

Stop and remove containers and networks created by Docker Compose.

```bash
docker compose down
```

**Note:** Named volumes are retained by default unless `-v` is specified.


## 6. Verify Running Containers

Check all currently running Docker containers.

```bash
docker ps
```
![docker ](<Screenshot 2026-12-20 174429.png>) ![docker ](<Screenshot 2026-12-20 174441.png>)


Testing Endpoints

front end Service
Base URL: http://localhost:3000

![alt text](<Screenshot 2026-12-20 173116.png>)

![alt text](<Screenshot 2026-12-20 175416.png>) 

![alt text](<Screenshot 2026-12-20 175436.png>)


backend end Service

Dev :

Base URL: http://localhost:3001
http://localhost:3001/api/tickets

![alt text](<Screenshot 2026-12-20 173130.png>)

prod :

Base URL: http://localhost:3002
http://localhost:3002/api/tickets

![alt text](<Screenshot 2026-11-18 173315.png>) ![alt text](<Screenshot 2026-12-20 173139.png>)