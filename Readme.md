# Static HTML Dockerized with Node.js

This project demonstrates how to serve a static HTML page using Node.js and containerize it with Docker. It includes a simple API to fetch a GitHub username from an email using the `github-username` package.

---

## Features

- Serve static HTML, CSS, and JS using Node.js (Express)
- API endpoint to fetch GitHub username from email
- Clean UI for user interaction
- Dockerized for easy deployment

---

## Project Structure

```
project/
 ├── public/
 │    ├── index.html
 │    ├── style.css
 │    └── script.js
 ├── index.js
 ├── package.json
 ├── Dockerfile
 └── .dockerignore
```

---

## Getting Started

### 1. Install dependencies

```
npm install
```

### 2. Run locally

```
node index.js
```

Open in browser:

```
http://localhost:3000
```

---

## API Endpoint

### POST `/api/find-username`

**Request:**

```json
{
  "email": "example@email.com"
}
```

**Response:**

```json
{
  "username": "github-username"
}
```

---

## Docker Setup

### 1. Build Docker image

```
docker build -t username-finder .
```

### 2. Run container

```
docker run -p 3000:3000 username-finder
```

Access:

```
http://localhost:3000
```

---

## Dockerfile

```Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

USER node

EXPOSE 3000

CMD ["node", "index.js"]
```

---

## Notes

- Static files are served from the `public` directory
- `index.html` is the default entry point
- Ensure Node.js version supports ES modules if using `"type": "module"`

---

## Tech Stack

- Node.js
- Express
- Docker
- github-username
