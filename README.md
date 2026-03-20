# Brew Haven Cafe - E-Commerce Platform

A full-stack e-commerce website for "Brew Haven Cafe", built with React (frontend), Java Spring Boot (backend), and H2/MySQL (database).

## Project Structure

```
.
├── frontend/              # React application using Vite
├── backend/              # Java Spring Boot application  
├── database/             # Database schema
└── .github/workflows/    # GitHub Actions CI/CD pipeline
```

## Prerequisites

- **Node.js** 18+ (for frontend)
- **Java** 17+ (for backend)
- **Maven** 3.9+ (for backend)
- **NPM** (comes with Node.js)

## Quick Start (Local Development)

### 1. Backend Setup & Start

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start on **http://localhost:8080** with H2 in-memory database.

> **Note:** The application uses H2 for development (auto-initialized with sample coffee shop data). For production, update `application.properties` to use MySQL.

### 2. Frontend Setup & Start

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on **http://localhost:5174**

### 3. Access the Application

- **Frontend:** http://localhost:5174
- **Backend API:** http://localhost:8080/api
- **H2 Console:** http://localhost:8080/h2-console (for development debugging)

## Available API Endpoints

- `GET /api/products` - Get all products
- `GET /api/cart?sessionId=...` - Get cart for session
- `POST /api/cart/add` - Add item to cart
- `GET /api/reviews?productId=...` - Get product reviews
- `POST /api/reviews` - Create review
- `POST /api/feedback` - Submit feedback

## Building for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/ecommerce-backend-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with a web server
```

## GitHub Setup & CI/CD

### 1. Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: E-commerce application"
```

### 2. Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### 3. CI/CD Pipeline

The repository includes an automated CI/CD pipeline (`.github/workflows/ci-cd.yml`) that:

- ✅ Builds backend with Maven on every push
- ✅ Tests backend code
- ✅ Builds and lints frontend
- ✅ Runs integration tests
- ✅ Checks code quality
- ✅ Notifies build status

**Pipeline runs on:**
- Push to `main` or `develop` branches
- Pull requests

**View pipeline results:**
- GitHub repository → "Actions" tab
- Check build logs and test results for each commit

## Database

### Development (H2 In-Memory)
- Automatically initialized with sample cafe data
- No external setup required
- Data resets on application restart

### Production (MySQL)
1. Update `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```
2. Run schema: `mysql < database/schema.sql`

## Sample Data

The application comes pre-loaded with sample cafe products:
- Coffee drinks (Espresso, Cappuccino, Latte, etc.)
- Pastries and desserts
- Beverages and tea
- Coffee beans

## Features

- 🛍️ **Product Catalog** - Browse coffee and pastry items
- 🛒 **Shopping Cart** - Add items with quantity management
- ⭐ **Product Reviews** - Rate and review products
- 💬 **Customer Feedback** - Share your experience
- 🔄 **Session Management** - Cart persists per browser session
- ✅ **Order Checkout** - Complete purchase flow

## Troubleshooting

### Backend showing "No products available"
1. Ensure backend is running: `mvn spring-boot:run`
2. Check backend console for errors
3. Verify `application.properties` has `spring.jpa.defer-datasource-initialization=true`

### CORS errors
- Backend CORS is configured for `http://localhost:5174`
- If using different port, update `@CrossOrigin` annotations in controllers

### Port already in use
- Backend (8080): `lsof -i :8080` (macOS/Linux) or `netstat -ano | find "8080"` (Windows)
- Frontend (5174): Vite will auto-select next available port

## Development Best Practices

- Create feature branches: `git checkout -b feature/feature-name`
- Commit frequently with clear messages
- Push to develop branch first, then create PR to main
- CI/CD pipeline validates all PRs before merge

## Contact & Support

For issues or questions, please create a GitHub issue in the repository.