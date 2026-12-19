# NEXUS — Cloud-Based E-Commerce Management Platform


flowchart TB
    A["React + Vite Frontend"] --> B["API Gateway - FastAPI :8000"]

    B --> C["User Service :8002"]
    B --> D["Order Service :8003"]
    B --> E["Notification Service :8004"]

    C --> F[("PostgreSQL")]
    D --> F

    G["Docker Compose"] -. manages .-> B
    G -. manages .-> C
    G -. manages .-> D
    G -. manages .-> E
    G -. manages .-> F

**NEXUS** is a microservices-based cloud computing project designed to demonstrate distributed application development, containerization, API management, database integration, and inter-service communication. It provides an administrative platform for managing customers, orders, and notifications through independent backend services connected using a centralized API Gateway.

---

## 1. System Architecture

NEXUS follows a microservices architecture in which each backend service handles a specific responsibility. The React frontend communicates with the backend through the API Gateway, which routes requests to the appropriate microservice.

```text
                  NEXUS PLATFORM
                        |
                React + Vite Frontend
                        |
                  API Gateway
                    FastAPI
                   Port 8000
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
      User Service  Order Service  Notification
       FastAPI       FastAPI        Service
       Port 8002     Port 8003      Port 8004
          |             |             |
          v             v             v
       PostgreSQL Database
              |
         Docker Network
```

*Note: The diagram represents the logical service architecture. PostgreSQL is the shared relational database infrastructure, with the User and Order Services using their respective database models.*

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Containerization | Docker, Docker Compose |
| API Communication | REST APIs, HTTPX |
| Documentation | Swagger UI / OpenAPI |

---

## 3. Microservices Overview

| Service | Port | Responsibility |
|---|---:|---|
| API Gateway | 8000 | Central request routing and orchestration |
| User Service | 8002 | Customer registration and management |
| Order Service | 8003 | Order management and CRUD operations |
| Notification Service | 8004 | Notification management |

Each service operates independently and exposes REST API endpoints. The API Gateway provides a unified entry point for frontend communication and handles request forwarding between services.

---

## 4. Admin Order-Creation Workflow

One of the key features of NEXUS is its administrative order-creation workflow. The administrator can create an order through the React dashboard without manually entering a customer ID.

The Gateway coordinates the User Service and Order Service to complete this operation.

```text
       Admin Dashboard
              |
       Enter Customer Details
       + Product Information
              |
              v
          API Gateway
              |
              v
       Check Customer Email
              |
         Customer Exists?
           /       \
         Yes        No
          |          |
          |     Create Customer
          |     through User Service
          |          |
          +-----+----+
                |
          Retrieve User ID
                |
                v
          Order Service
                |
          Create New Order
                |
                v
           PostgreSQL
                |
                v
       Return Success Response
                |
                v
       Refresh Dashboard Data
```

This workflow demonstrates service orchestration, inter-service communication, customer lookup, automatic customer registration, and database-backed order creation.

---

## 5. Frontend Dashboard

The NEXUS administrative dashboard provides a centralized interface for monitoring and managing the platform. It displays dynamic statistics for registered users, total orders, active microservices, and generated notifications.

The dashboard also includes automatic service health monitoring through a custom React hook. Administrators can view the operational status of individual microservices and create new customer orders using the integrated order-creation form.

---

## 6. Database and Persistence

PostgreSQL is used as the relational database, while SQLAlchemy provides ORM-based database interaction. The User Service and Order Service maintain their respective database models and support database-backed CRUD operations.

This implementation replaces the earlier in-memory storage approach with persistent relational data management.

---

## 7. Containerization and Infrastructure

Docker and Docker Compose are used to containerize and manage the NEXUS services. The containers communicate through a shared Docker network, while the database provides relational storage for application records.

The containerized architecture makes it possible to manage individual services independently and provides a consistent development environment.

---

## 8. Implemented Features

- Microservices-based backend architecture.
- Centralized FastAPI API Gateway.
- Database-backed User and Order Services.
- Complete CRUD operations for users and orders.
- Automated customer lookup and registration.
- Admin order creation through the React dashboard.
- Inter-service communication using HTTPX.
- PostgreSQL integration with SQLAlchemy.
- Docker-based containerization and networking.
- Dynamic administrative dashboard.
- Automatic microservice health monitoring.
- Swagger UI documentation for backend APIs.

---

## 9. Project Structure

```text
NEXUS/
|
|-- frontend/
|   |-- src/
|       |-- components/
|       |-- pages/
|       |-- services/
|       |-- hooks/
|
|-- gateway/
|   |-- main.py
|
|-- services/
|   |-- user_service/
|   |-- order_service/
|   |-- notification_service/
|
|-- docker-compose.yml
|-- README.md
```

---

## 10. Project Objectives

The primary objective of NEXUS is to implement and understand core cloud computing concepts through a practical distributed application. It demonstrates how independent microservices can communicate through a centralized API Gateway, how relational databases can support persistent application data, and how Docker can simplify service deployment and management.

---

## 11. Current Project Status

The core microservices, API Gateway, PostgreSQL integration, Docker-based infrastructure, administrative dashboard, service health monitoring, and Admin Order-Creation workflow have been implemented successfully.

The remaining planned work focuses on completing the agreed frontend integration with the Order Service through the API Gateway and performing a final architectural review.

---

**Project:** NEXUS — Cloud Computing Project  
**Architecture:** Microservices  
**Backend:** FastAPI  
**Frontend:** React + Vite  
**Database:** PostgreSQL  
**Containerization:** Docker + Docker Compose
