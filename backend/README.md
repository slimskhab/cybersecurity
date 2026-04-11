# Backend - Express.js API Server

An intentionally vulnerable Express.js REST API for educational purposes. This backend demonstrates common security vulnerabilities like SQL injection through raw SQL queries and weak authentication.

⚠️ **DO NOT USE IN PRODUCTION** - This is for learning purposes only.

## Overview

The backend provides a RESTful API for managing three main resources:

- **Ingredients** - Raw materials or components
- **Models** - Data models or configurations
- **Processes** - Workflows or procedures

All endpoints require JWT authentication and include intentional security vulnerabilities for learning.

## Project Structure

```text
backend/
├── src/
│   ├── index.js                    # Main app setup and server start
│   ├── controllers/                # Request handlers for business logic
│   │   ├── ingredientController.js
│   │   ├── modelController.js
│   │   └── processController.js
│   ├── middleware/
│   │   └── auth.js                 # JWT verification middleware
│   ├── routers/                    # Route definitions
│   │   ├── ingredientRouter.js
│   │   ├── modelRouter.js
│   │   └── processRouter.js
│   └── services/
│       ├── db.js                   # PostgreSQL connection & migrations
│       ├── ingredientService.js
│       ├── modelService.js
│       └── processService.js
├── models/
│   └── README.md                   # Data model documentation
├── Dockerfile                      # Docker container configuration
├── package.json                    # Dependencies
└── .env                           # Environment variables (create locally)
```

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js v5.1.0
- **Database**: PostgreSQL 16
- **Authentication**: JWT (jsonwebtoken)
- **Middleware**: CORS, body-parser, dotenv

## Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=4000
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=postgres
PGDATABASE=cybersecurity
JWT_SECRET=dev-secret
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/cybersecurity
```

## Installation & Setup

### Option 1: Local Development

```bash
# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# OR start production server
npm start
```

The API will be available at `<http://localhost:4000>`

### Option 2: Docker

```bash
# Build and run with Docker Compose (from project root)
docker-compose up backend
```

## API Endpoints

### Authentication

**POST** `/auth/login` - Generate JWT token

```bash
curl -X POST <http://localhost:4000/auth/login> \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**GET** `/health` - Health check endpoint

```bash
curl -H "Authorization: Bearer <token>" <http://localhost:4000/health>
```

### Ingredients

All endpoints require `Authorization: Bearer <token>` header.

- **POST** `/ingredients` - Create new ingredient
- **GET** `/ingredients` - List all ingredients
- **GET** `/ingredients?q=<search>` - Search ingredients (VULNERABLE to SQL injection)
- **PUT** `/ingredients/:id` - Update ingredient
- **DELETE** `/ingredients/:id` - Delete ingredient

### Models

- **POST** `/models` - Create new model
- **GET** `/models` - List all models
- **GET** `/models?q=<search>` - Search models (VULNERABLE to SQL injection)
- **PUT** `/models/:id` - Update model
- **DELETE** `/models/:id` - Delete model

### Processes

- **POST** `/processes` - Create new process
- **GET** `/processes` - List all processes
- **GET** `/processes?q=<search>` - Search processes (VULNERABLE to SQL injection)
- **PUT** `/processes/:id` - Update process
- **DELETE** `/processes/:id` - Delete process

## Security Vulnerabilities (For Learning)

### 1. SQL Injection - Raw String Concatenation

**Location**: Search endpoints in services

**Vulnerable Pattern**:

```javascript
const query = `SELECT * FROM ingredients WHERE name LIKE '%${searchTerm}%'`;
```

**Attack Example**:

```text
GET /ingredients?q=%' OR 1=1 --
GET /ingredients?q=%' UNION SELECT * FROM pg_users --
```

**Why It's Vulnerable**: User input is directly concatenated into SQL queries without parameterization.

**Mitigation**: Use parameterized queries:

```javascript
const query = `SELECT * FROM ingredients WHERE name LIKE $1`;
const result = await pool.query(query, [`%${searchTerm}%`]);
```

### 2. Weak JWT Implementation

**Location**: `/auth/login` endpoint

**Issues**:

- Accepts any non-empty username/password (no real validation)
- Uses weak default secret (`dev-secret`)
- 2-hour expiration without refresh tokens

**Production Solution**:

- Validate credentials against hashed passwords in database
- Use strong, randomly generated secrets
- Implement refresh token mechanism
- Add rate limiting to prevent brute force

### 3. No Input Validation

**Location**: All POST/PUT endpoints

**Issues**:

- No validation on request body fields
- No limits on string lengths
- No type checking

**Production Solution**:

```javascript
const { body, validationResult } = require('express-validator');

router.post('/', [
  body('name').isString().trim().isLength({ min: 1, max: 100 }),
  body('description').optional().isString().trim().isLength({ max: 1000 })
], handler);
```

## Database Schema

The database is automatically migrated on startup using the `migrate()` function in [src/services/db.js](src/services/db.js).

**Tables Created**:

- `ingredients` (id, name, description)
- `models` (id, name, description, puht, range)
- `processes` (id, name, description, workflow_id)

## Development

### Running Tests

Currently, no automated tests are configured. To add tests:

```bash
npm install --save-dev jest supertest
npm test
```

### Code Structure

- **Controllers**: Handle request/response logic
- **Services**: Contains business logic and database operations (VULNERABLE queries here)
- **Routers**: Define REST endpoints and route them to controllers
- **Middleware**: Auth middleware validates JWT tokens
- **Services/db.js**: PostgreSQL connection pool and migrations

### Adding New Endpoints

1. Create a new service file: `src/services/newResource.js`
2. Create a controller: `src/controllers/newResourceController.js`
3. Create a router: `src/routers/newResourceRouter.js`
4. Import and use in `src/index.js`

## Common Issues

### Port Already in Use

```bash
lsof -i :4000
kill -9 <PID>
```

### Database Connection Error

- Verify PostgreSQL is running
- Check `.env` credentials
- Ensure database exists: `createdb cybersecurity`

### JWT Token Invalid

- Token may have expired (2-hour default)
- Re-login to get a new token
- Check `Authorization` header format: `Bearer <token>`

## Production Hardening Checklist

- [ ] Use parameterized queries for all database operations
- [ ] Implement proper input validation (joi, yup, validator)
- [ ] Use strong, random JWT secret (AWS Secrets Manager)
- [ ] Validate credentials against bcrypt-hashed passwords
- [ ] Implement rate limiting
- [ ] Add HTTPS/TLS
- [ ] Enable CORS properly (not `*`)
- [ ] Add request logging (morgan, winston)
- [ ] Implement error handling middleware
- [ ] Use environment-specific configurations
- [ ] Add database connection pooling limits
- [ ] Implement CSRF protection
- [ ] Add security headers (helmet)
- [ ] Use databases user with limited permissions

## Resources

- Express.js Documentation: <https://expressjs.com/>
- PostgreSQL Node.js Driver: <https://node-postgres.com/>
- JWT Best Practices: <https://tools.ietf.org/html/rfc8725>
- OWASP SQL Injection: <https://owasp.org/www-community/attacks/SQL_Injection>
- OWASP Authentication Cheat Sheet: <https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html>

## Scripts

- `npm run dev` - Start development server with auto-reload (nodemon)
- `npm start` - Start production server
- `npm test` - Run tests (not configured yet)

## License

Educational project for learning purposes.
