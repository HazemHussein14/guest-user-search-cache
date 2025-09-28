# Guest User Search Cache

A simple **NestJS** application that demonstrates how to cache guest user search results using **Redis**.
This project includes example endpoints for flights and hotels to showcase caching in action.

---

##  Features

- Caches search results for guest users.
- Uses **Redis** as a cache store.
- Provides middleware to manage guest sessions.
- Example endpoints for flights and hotels.
- Fully Dockerized setup for easy local development.

---

##  Technologies

- [NestJS](https://nestjs.com/)
- [Redis](https://redis.io/)
- [Docker](https://www.docker.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/) for code quality
- [Jest](https://jestjs.io/) for testing

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v20+ recommended)
- [Docker](https://www.docker.com/get-started)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/guest-user-search-cache.git
cd guest-user-search-cache
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
REDIS_URL=redis://redis-server:6379
CACHE_TTL=600000   # Cache TTL in ms (10 minutes)
```

---

## Running the Application

### Option 1: Local (with Dockerized Redis)

1. Start Redis via Docker:

   ```bash
   docker run -p 6379:6379 -d redis
   ```

2. Start the NestJS app:

   ```bash
   npm run start:dev
   ```

3. Visit: [http://localhost:3000](http://localhost:3000)

---

### Option 2: Full Docker Setup

1. Build the image:

   ```bash
   docker build -t guest-user-search-cache .
   ```

2. Run the container:

   ```bash
   docker run -p 3000:3000 guest-user-search-cache
   ```

3. Or use Docker Compose:

   ```bash
   docker-compose up
   ```

---

## API Endpoints

### **Flights Search**

`GET /search/flights`

**Query Parameters:**

- `origin` (string, optional)
- `destination` (string, optional)
- `date` (string, optional, format: YYYY-MM-DD)
- `maxPrice` (number, optional)

Example:

```bash
curl http://localhost:3000/search/flights?origin=JFK&destination=LAX
```

---

### **Hotels Search**

`GET /search/hotels`

**Query Parameters:**

- `destination` (string, optional)
- `stars` (number, optional)
- `maxPrice` (number, optional)

Example:

```bash
curl http://localhost:3000/search/hotels?destination=LAX&stars=4
```

---

## Testing Caching Behavior

- **First Request** → Fetches fresh results and caches them in Redis.
- **Second Request with same parameters** → Returns results directly from cache.

---

## 📂 Project Structure

```
.
├── src
│   ├── app.module.ts
│   ├── main.ts
│   ├── cache/
│   ├── config/
│   ├── guest-session/
│   └── search/
├── test/
├── docker-compose.yml
├── Dockerfile
├── package.json
├── tsconfig.json
└── README.md
```

---

## Configuration

- `REDIS_URL` → Redis connection string (default: `redis://localhost:6379`)
- `CACHE_TTL` → Cache expiration in milliseconds (default: `600000`)
