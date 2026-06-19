# Saving Goals API - Backend

A secure REST API built with Express.js and TypeScript for managing saving goals with user authentication and authorization.

## Features

- 🔐 **User Authentication** - Secure JWT-based authentication with bcrypt password hashing
- 💰 **Saving Goals Management** - Create, read, update, and delete saving goals
- 🛡️ **Security** - Helmet for secure HTTP headers, rate limiting, and CORS protection
- 📊 **Admin Controls** - Role-based access control with admin middleware
- 🗄️ **SQLite Database** - Lightweight database for data persistence
- ⚡ **Express.js** - Fast and minimalist web framework
- 📝 **TypeScript** - Full type safety and better development experience

## Prerequisites

- Node.js (v18 or higher)
- npm
- SQLite3

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
SECRET_KEY=your_secret_key_here
PORT=3000
```

4. Build the project:
```bash
npm run build
```

## Available Scripts

- `npm run dev` - Run the development server
- `npm run build` - Compile TypeScript to JavaScript
- `npm test` - Run tests (not yet implemented)

## Project Structure

```
backend/
├── controller/          # Request handlers
│   ├── authController.ts       # Authentication logic
│   └── savingGoalsController.ts # Saving goals logic
├── middleware/          # Express middleware
│   ├── authMiddleware.ts       # JWT verification
│   └── adminChecker.ts         # Admin authorization
├── routes/              # API routes
│   ├── auth.ts                 # Authentication routes
│   ├── savingGoals.ts          # Saving goals routes
│   └── router.ts               # Main router
├── services/            # Business logic
│   ├── authServices.ts         # Authentication services
│   └── savingGoalsServices.ts  # Saving goals services
├── app.ts              # Express application setup
├── db.ts               # Database initialization
└── index.ts            # Entry point
```

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /api/auth/register` - Register a new user
  - Body: `{ username: string, password: string }`
  - Response: `{ message: "User registered successfully" }`

- `POST /api/auth/login` - Login user
  - Body: `{ username: string, password: string }`
  - Response: `{ token: string }`

### Saving Goals Routes (`/api/savingGoals`)

All routes require authentication token in the Authorization header.

- `GET /api/savingGoals` - Get all saving goals
- `POST /api/savingGoals` - Create a new saving goal
- `PUT /api/savingGoals/:id` - Update a saving goal
- `DELETE /api/savingGoals/:id` - Delete a saving goal

## Security Features

- **Helmet** - Sets various HTTP headers to secure the application
- **Rate Limiting** - Limits requests to 100 per 15 minutes
- **CORS** - Configured to allow requests from `http://localhost:5173`
- **JWT** - Tokens expire after 1 hour
- **Password Hashing** - Bcrypt with salt rounds of 10

## Dependencies

- **express** - Web application framework
- **typescript** - TypeScript language
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT handling
- **sqlite3** - SQLite database driver
- **helmet** - HTTP headers security
- **express-rate-limit** - Rate limiting middleware
- **dotenv** - Environment variables management
- **cors** - Cross-Origin Resource Sharing

## Development Dependencies

- **ts-node-dev** - Development server with auto-reload
- **@types/* ** - TypeScript type definitions

## Environment Variables

Create a `.env` file with the following variables:

```env
SECRET_KEY=your_jwt_secret_key
PORT=3000
```

## Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

The API will be available at `http://localhost:3000`

## Usage Example

### Register a new user
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user1","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user1","password":"password123"}'
```

### Get saving goals (with token)
```bash
curl -X GET http://localhost:3000/api/savingGoals \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Database

The application uses SQLite for data persistence. The database is automatically initialized on startup. The database file is created in the project root.

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `429` - Too Many Requests

## Future Improvements

- [ ] Add comprehensive test suite
- [ ] Implement email verification
- [ ] Add refresh token functionality
- [ ] Implement password reset feature
- [ ] Add logging system
- [ ] Add OpenAPI/Swagger documentation
- [ ] Implement pagination for list endpoints

## License

ISC

## Contributing

Feel free to fork this project and submit pull requests for any improvements.
