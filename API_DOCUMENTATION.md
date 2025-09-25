# API Documentation

## Overview

The Recruitment Platform API provides authentication and user management endpoints. All endpoints return JSON responses and use standard HTTP status codes.

**Base URL:** `http://localhost:5000/api`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

All errors follow this format:

```json
{
  "error": "Error message",
  "details": "Additional error details (development only)"
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `404` - Not Found
- `500` - Internal Server Error

## Endpoints

### Authentication

#### Register User

**POST** `/auth/register`

Creates a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Validation Rules:**
- `email`: Valid email format, required
- `password`: Minimum 8 characters, at least 1 letter and 1 number, required
- `name`: Optional, 2-100 characters if provided

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**

*Email already exists (400):*
```json
{
  "error": "User with this email already exists"
}
```

*Validation errors (400):*
```json
{
  "error": "Validation failed",
  "details": [
    {
      "msg": "Please provide a valid email address",
      "param": "email",
      "location": "body"
    }
  ]
}
```

#### Login User

**POST** `/auth/login`

Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Validation Rules:**
- `email`: Valid email format, required
- `password`: Required

**Success Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**

*Invalid credentials (401):*
```json
{
  "error": "Invalid email or password"
}
```

### User Management

#### Get User Profile

**GET** `/user/profile`

Retrieves the authenticated user's profile information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

*Missing token (401):*
```json
{
  "error": "Access token required"
}
```

*Invalid token (401):*
```json
{
  "error": "Invalid token"
}
```

*Expired token (401):*
```json
{
  "error": "Token expired"
}
```

*User not found (401):*
```json
{
  "error": "User not found"
}
```

### System

#### Health Check

**GET** `/health`

Returns the API health status.

**Success Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

## Rate Limiting

The API implements rate limiting to prevent abuse:

- **Limit:** 100 requests per 15 minutes per IP address
- **Response when exceeded (429):**
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

## Security Features

### Password Security
- Passwords are hashed using bcrypt with 12 salt rounds
- Minimum password requirements enforced
- Passwords are never returned in API responses

### JWT Security
- Tokens are signed with a secret key
- Default expiration time: 1 hour
- Tokens are validated on every protected request
- User existence is verified on each request

### Input Validation
- All inputs are validated using express-validator
- Email addresses are normalized
- SQL injection protection through parameterized queries

### CORS Protection
- Cross-origin requests are restricted to configured origins
- Credentials are supported for authenticated requests

## Example Usage

### Complete Registration Flow

1. **Register a new user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePass123",
    "name": "John Doe"
  }'
```

2. **Use the returned token to access profile:**
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### Login Flow

1. **Login with credentials:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePass123"
  }'
```

2. **Use the returned token for subsequent requests**

## Development Notes

### Database Schema

The API uses the following PostgreSQL schema:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Environment Variables

Required environment variables for the API:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=recruitment_platform
DB_USER=postgres
DB_PASSWORD=password

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=1h

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Testing

You can test the API using tools like:
- **curl** (command line)
- **Postman** (GUI)
- **Insomnia** (GUI)
- **Thunder Client** (VS Code extension)

### Common Issues

1. **Token Expiration**: Tokens expire after 1 hour by default
2. **CORS Errors**: Ensure frontend URL is configured correctly
3. **Database Connection**: Verify PostgreSQL is running and accessible
4. **Validation Errors**: Check request body format and required fields
