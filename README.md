# Recruitment Platform Prototype

A full-stack recruitment platform prototype built with React, Express.js, PostgreSQL, and JWT authentication.

## 🚀 Features

- **User Registration & Authentication**: Secure JWT-based authentication with password hashing
- **User Profile Management**: Protected routes for user profile access
- **Modern Tech Stack**: React frontend with Express.js backend
- **Database Integration**: PostgreSQL with proper schema design
- **Security**: Password validation, JWT tokens, CORS protection, rate limiting
- **Docker Support**: Easy deployment with Docker Compose

## 🏗️ Architecture

### Backend (Express.js + PostgreSQL)
- **Authentication**: JWT-based auth with bcrypt password hashing
- **API Routes**: RESTful endpoints for auth and user management
- **Security**: Helmet, CORS, rate limiting, input validation
- **Database**: PostgreSQL with connection pooling

### Frontend (React)
- **Routing**: React Router for navigation
- **State Management**: Context API for authentication state
- **API Integration**: Axios with interceptors for token management
- **UI**: Responsive design with modern CSS

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v13 or higher)
- Docker & Docker Compose (optional)

## 🛠️ Installation & Setup

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recruitment-platform
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: localhost:5432

### Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your database credentials
   ```

4. **Set up PostgreSQL database**
   ```sql
   CREATE DATABASE recruitment_platform;
   ```

5. **Initialize database schema**
   ```bash
   psql -U postgres -d recruitment_platform -f database/init.sql
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

## 🔧 Environment Variables

### Backend (.env)
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=recruitment_platform
DB_USER=postgres
DB_PASSWORD=password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=1h

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

### Frontend
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response (201):**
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

#### POST /api/auth/login
Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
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

### User Endpoints

#### GET /api/user/profile
Get user profile information (Protected Route).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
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

### Health Check

#### GET /api/health
Check API health status.

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

## 🔒 Security Features

### Password Requirements
- Minimum 8 characters
- At least one letter
- At least one number

### JWT Authentication
- Tokens expire after 1 hour
- Secure secret key for signing
- Automatic token validation on protected routes

### Security Middleware
- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing protection
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Express-validator for request validation

## 🗄️ Database Schema

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
```

## 🚀 Deployment

### Production Considerations

1. **Environment Variables**
   - Use strong JWT secrets
   - Configure production database
   - Set appropriate CORS origins

2. **Database**
   - Use connection pooling
   - Set up database backups
   - Configure SSL connections

3. **Security**
   - Enable HTTPS
   - Use environment-specific secrets
   - Implement proper logging

### Docker Production Deployment

```bash
# Build and start production containers
docker-compose -f docker-compose.prod.yml up -d
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📈 Scaling Suggestions

### Short-term Improvements
- Add refresh tokens for better session management
- Implement role-based access control (admin, recruiter, candidate)
- Add input sanitization and XSS protection
- Implement comprehensive logging

### Medium-term Enhancements
- Add Redis for session caching
- Implement job posting and application features
- Add file upload for resumes and profile pictures
- Implement email verification and password reset

### Long-term Scaling
- Microservices architecture
- Load balancer with auto-scaling
- Kubernetes deployment
- CDN for static assets
- Database sharding and read replicas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify PostgreSQL is running
   - Check database credentials in .env
   - Ensure database exists

2. **JWT Token Errors**
   - Check JWT_SECRET is set
   - Verify token hasn't expired
   - Ensure proper Authorization header format

3. **CORS Issues**
   - Verify FRONTEND_URL in backend .env
   - Check frontend is running on correct port

### Getting Help

- Check the logs: `docker-compose logs [service_name]`
- Verify environment variables
- Ensure all services are running
- Check network connectivity between services

## 📞 Support

For support and questions, please open an issue in the repository.
