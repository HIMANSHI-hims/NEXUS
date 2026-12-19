# NEXUS — Cloud-Based E-Commerce Management Platform

NEXUS is a cloud computing project designed to demonstrate a microservices-based e-commerce management platform. It follows a distributed architecture in which different application functionalities are separated into independent services that communicate through a centralized API Gateway. The project focuses on understanding core cloud computing concepts such as microservices architecture, containerization, inter-service communication, database persistence, API management, and service health monitoring.

## Project Overview

NEXUS consists of a React-based administrative frontend, a FastAPI-powered API Gateway, and independent backend microservices for user management, order management, and notifications. Each microservice is responsible for a specific business function, allowing the application to maintain modularity and separation of concerns. The API Gateway acts as the central entry point for frontend requests and forwards them to the appropriate backend service.

## Architecture and Implementation

The frontend is developed using React and Vite, providing an administrative dashboard for monitoring the platform. The dashboard displays dynamic statistics such as total registered users, total orders, active microservices, and generated notifications. It also includes automatic service health monitoring, allowing administrators to view the operational status of individual microservices.

The backend is implemented using FastAPI and follows a microservices architecture. The User Service handles customer registration, retrieval, and management, while the Order Service manages order creation, retrieval, updating, and deletion. The Notification Service is responsible for handling notification-related functionality. Each service operates independently and exposes its own REST API.

The NEXUS API Gateway serves as the central communication layer between the frontend and backend services. It forwards requests to the appropriate microservice using HTTP communication. It also implements an administrative order-creation workflow in which the Gateway checks whether a customer already exists using their email address. If the customer is not registered, the Gateway creates a new customer through the User Service, retrieves the generated user ID, and forwards the order details to the Order Service. This demonstrates inter-service communication and service orchestration.

## Database Management

PostgreSQL is used as the relational database for storing application data. SQLAlchemy is integrated into the backend services to provide object-relational mapping (ORM) and database operations. The User Service and Order Service use database models to manage their respective records, replacing the earlier in-memory data approach with persistent database-backed operations.

## Containerization and Infrastructure

Docker and Docker Compose are used to containerize and manage the NEXUS application services. The services communicate through a shared Docker network, while PostgreSQL provides centralized relational data storage. Docker-based deployment allows individual services to be managed independently and simplifies the development and execution of the distributed application.

## Technology Stack

- **Frontend:** React, Vite, JavaScript, CSS
- **Backend:** Python, FastAPI
- **Database:** PostgreSQL
- **ORM:** SQLAlchemy
- **Containerization:** Docker, Docker Compose
- **API Communication:** REST APIs, HTTPX
- **API Documentation:** Swagger UI / OpenAPI
- **Architecture:** Microservices Architecture

## Current Features

- Administrative dashboard with dynamic platform statistics.
- Independent User, Order, and Notification microservices.
- Centralized API Gateway for backend communication.
- Database-backed user and order management.
- Complete CRUD functionality in the User and Order Services.
- Automated customer lookup and registration during admin order creation.
- Order creation through the React administrative dashboard.
- Automatic refresh of order statistics after successful order creation.
- Individual microservice health monitoring.
- Docker-based service management and networking.

## Project Objective

The primary objective of NEXUS is to demonstrate how a distributed application can be designed using independent microservices, centralized API management, relational database integration, and containerized infrastructure. The project emphasizes practical implementation and understanding of cloud computing concepts rather than simply developing a conventional e-commerce interface.

## Project Status

The core microservices, database integration, API Gateway, dashboard monitoring, and administrative order-creation workflow have been implemented. Further work is focused on completing the frontend integration with the Order Service through the API Gateway and conducting a final architectural review.
