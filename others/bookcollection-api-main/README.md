# Book Collection API

The Book Collection API is a RESTful API that allows you to manage a collection of books and their corresponding authors.

## Prerequisites

Before running the application and the client-side code, make sure you have the following dependencies installed:

- Java Development Kit (JDK) 8 or later
- Node.js

## Server-Side Application

### Setup

1. Clone the repository or download the source code.
2. Open the project in your preferred IDE.
3. Build the project to resolve dependencies.

### Configuration

1. Open the `application.properties` file located in the `src/main/resources` directory.
2. Configure the database connection properties according to your environment. By default, the application uses an in-memory H2 database.

### Run

1. Run the main class `BookCollectionApiApplication` to start the server-side application.
2. The application will start on `http://localhost:8080` by default.

## Client-Side Code

### Setup

1. Open a terminal or command prompt.
2. Navigate to the directory where you have the `client.js` file.
3. Run `npm install` to install the necessary dependencies.

### Run

1. Run `npm start` to start the client-side code.
2. The client-side code will interact with the server-side API endpoints.

## Usage

The server-side application provides the following API endpoints:

- `POST /authors`: Create a new author.
- `PUT /authors/{id}`: Update an existing author.
- `GET /authors/{id}`: Retrieve an author by ID.
- `GET /authors`: Retrieve all authors.
- `DELETE /authors/{id}`: Delete an author by ID.

- `POST /books/{id}`: Create or update a book with the given ID.
- `GET /books/{id}`: Retrieve a book by ID.
- `GET /books`: Retrieve all books.
- `DELETE /books/{id}`: Delete a book by ID.

The client-side code in `client.js` demonstrates how to consume these API endpoints and perform various operations, such as creating an author and book, updating a book, retrieving books by ID, deleting a book, and more.
