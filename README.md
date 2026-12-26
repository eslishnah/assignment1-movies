
# Assignment 1 - Movies API

**Name:** Sandzhar Fazyl  
**Group:** SE-2536  
**Last digit of student ID:** 2  
**Variant:** 2 - Movies
## Description

A REST-style JSON API built with pure Node.js.
It uses the built-in HTTP module and stores data in a JSON file.

## Installation

```bash
npm install
npm start
```

Development mode:

```bash
npm run dev
```

Server runs at http://localhost:3000

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/movies | Get all movies |
| GET | /api/movies/:id | Get one movie |
| POST | /api/movies | Create movie |
| PUT | /api/movies/:id | Replace movie |
| PATCH | /api/movies/:id | Update movie |
| DELETE | /api/movies/:id | Delete movie |

## Filter

GET /api/movies?genre=Sci-Fi

## Examples

```bash
curl http://localhost:3000/

curl http://localhost:3000/api/movies

curl http://localhost:3000/api/movies?genre=Action

curl http://localhost:3000/api/movies/movie-001

curl -X POST http://localhost:3000/api/movies -H "Content-Type: application/json" -d "{\"title\":\"Titanic\",\"genre\":\"Drama\",\"year\":1997,\"rating\":7.9}"

curl -X PUT http://localhost:3000/api/movies/movie-001 -H "Content-Type: application/json" -d "{\"title\":\"Interstellar\",\"genre\":\"Sci-Fi\",\"year\":2014,\"rating\":9}"

curl -X PATCH http://localhost:3000/api/movies/movie-001 -H "Content-Type: application/json" -d "{\"rating\":9.5}"

curl -X DELETE http://localhost:3000/api/movies/movie-001
```

## AI Usage

ChatGPT was used to assist with code structure, debugging and documentation.
