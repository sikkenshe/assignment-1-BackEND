# Assignment 1 — Movies REST API

## Student Information

- **Student:** Bekkazy Bekarys
- **Group:** SE-2531
- **Student ID last digit:** 2
- **Variant:** 2 — Movies
- **Course:** BackEnd

## Project Description

This project is a REST-style API for managing movies, developed using pure Node.js without Express or other frameworks.

The API supports creating, reading, updating, partially updating, deleting, and filtering movies by genre.

Movie data is stored in a JSON file.

## Technologies Used

- Node.js
- JavaScript
- HTTP module
- FS Promises
- Path module
- Crypto module
- JSON

## Project Structure

```text
assignment1-movies/
├── data/
│   └── movies.json
├── postman/
├── src/
│   ├── server.js
│   ├── router.js
│   ├── handlers.js
│   ├── storage.js
│   ├── validate.js
│   └── utils.js
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. Clone the repository.
2. Open the project folder.
3. Install dependencies (there are no runtime dependencies):

```bash
npm install
```

## Running the Server

```bash
npm start
```

The default server port is 3000.

To use another port:

```bash
PORT=3001 npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/movies | Get all movies |
| GET | /api/movies/:id | Get one movie |
| POST | /api/movies | Create a movie |
| PUT | /api/movies/:id | Update all movie fields |
| PATCH | /api/movies/:id | Update selected fields |
| DELETE | /api/movies/:id | Delete a movie |

## Filtering

Movies can be filtered by genre:

```text
GET /api/movies?genre=Sci-Fi
```

The genre filter is case-insensitive.

## Movie Fields

| Field | Type | Validation |
|---|---|---|
| title | String | Required, non-empty |
| genre | String | Required, non-empty |
| year | Integer | 1888 to current year |
| rating | Number | 0 to 10 |
| id | String | Generated automatically |
| createdAt | String | Generated automatically |
| updatedAt | String | Generated automatically |

## Example Requests

Create a movie:

```bash
curl -X POST http://localhost:3000/api/movies \
-H "Content-Type: application/json" \
-d '{"title":"Avatar","genre":"Sci-Fi","year":2009,"rating":8.5}'
```

Get all movies:

```bash
curl http://localhost:3000/api/movies
```

Filter by genre:

```bash
curl "http://localhost:3000/api/movies?genre=Sci-Fi"
```

Get one movie:

```bash
curl http://localhost:3000/api/movies/movie-001
```

Update a movie:

```bash
curl -X PUT http://localhost:3000/api/movies/movie-001 \
-H "Content-Type: application/json" \
-d '{"title":"Avatar","genre":"Fantasy","year":2009,"rating":9.0}'
```

Partially update a movie:

```bash
curl -X PATCH http://localhost:3000/api/movies/movie-001 \
-H "Content-Type: application/json" \
-d '{"rating":9.5}'
```

Delete a movie:

```bash
curl -X DELETE http://localhost:3000/api/movies/movie-001
```

## Error Handling

The API handles the following errors:

400 Bad Request — invalid JSON or validation errors.

404 Not Found — resource or route not found.

405 Method Not Allowed — unsupported HTTP method.

500 Internal Server Error — unexpected server error.

## Postman Testing
A Postman Collection is provided in the postman directory. It contains the main API requests and error-testing scenarios.

## AI Usage Statement

AI tools were used as an assistant for understanding the assignment requirements, learning Node.js concepts, debugging, and improving project documentation. The project was reviewed and tested by the student.