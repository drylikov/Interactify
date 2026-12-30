# Interactify

<a href="https://github.com/drylikov/Interactify/actions/workflows/ci.yml"><img src="https://github.com/drylikov/Interactify/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
<a href="api/server.js"><img src="https://img.shields.io/badge/Backend-Express%20%2B%20MongoDB-339933?logo=node.js&logoColor=white" alt="Backend"></a>
<a href="Interactify/src/App.js"><img src="https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black" alt="Frontend"></a>

A full-stack social networking application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Project Structure

- `api/` — Express + Mongoose REST API (`server.js`, `models/`, `routes/`)
- `Interactify/` — React frontend (`public/`, `src/components/`, `src/pages/`, `src/axiosConfig.js`)

## API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Log in with username and password |
| `GET` | `/api/users/:id` | Fetch a user profile (without password) |
| `PUT` | `/api/users/:id` | Update your own account |
| `DELETE` | `/api/users/:id` | Delete your own account |
| `PUT` | `/api/users/:id/follow` | Follow a user |
| `PUT` | `/api/users/:id/unfollow` | Unfollow a user |
| `POST` | `/api/posts` | Create a new post |
| `GET` | `/api/posts/:id` | Get a post by ID |
| `PUT` | `/api/posts/:id` | Update your own post |
| `DELETE` | `/api/posts/:id` | Delete your own post |
| `PUT` | `/api/posts/:id/like` | Like a post |
| `GET` | `/api/posts/timeline/:userId` | Get timeline posts for a user and followings |

## Environment Variables

Backend (`api/.env`):

```env
MONGO_URL=mongodb://localhost:27017/interactify
PORT=8800
```

Frontend (`Interactify/.env`, optional):

```env
REACT_APP_API_URL=http://localhost:8800/api
```

## Note on Dependencies

This repository previously ignored `package*` in `.gitignore`, so `package.json` files are not currently tracked. To run the project locally, initialize or restore `package.json` inside `api/` (`express`, `mongoose`, `dotenv`, `helmet`, `morgan`, `cors`, `bcrypt`) and `Interactify/` (`react`, `react-dom`, `react-router-dom`, `axios`, `bootstrap`).

## License

[MIT](./LICENSE) © [Denis Rylikov](https://github.com/drylikov)
