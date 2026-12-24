const baseUrl = process.env.BOOK_API_URL || "http://localhost:8080";
const apiUser = process.env.BOOK_API_USER;
const apiPass = process.env.BOOK_API_PASSWORD;
if (!apiUser || !apiPass) {
  throw new Error("Set BOOK_API_USER and BOOK_API_PASSWORD environment variables before running client.js.");
}
const authHeader = "Basic " + Buffer.from(`${apiUser}:${apiPass}`).toString("base64");
const defaultHeaders = { Authorization: authHeader, "Content-Type": "application/json" };

// Helper function to handle the response and parse JSON
async function handleResponse(response) {
    if (response.status === 200 || response.status === 201) {
      return response.json();
    } else {
      throw new Error(`HTTP error: ${response.status}`);
    }
  }
  
  // Create a new author and book
  async function createAuthorAndBook() {
    const author = {
      name: "John Doe",
      email: "johndoe@example.com"
    };
  
    const book = {
      id: null, // Will be updated after creating the author
      title: "Sample Book",
      description: "This is a sample book",
      authorId: null // Will be updated after creating the author
    };
  
    // Create the author
    const createAuthorResponse = await fetch(`${baseUrl}/authors`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(author)
    });
    const createdAuthor = await handleResponse(createAuthorResponse);
  
    // Update the book's author ID with the created author's ID
    // For this script, we'll use the author's ID as the book's ID
    book.authorId = createdAuthor.id;
    book.id = createdAuthor.id;
  
    // Create the book
    const createBookResponse = await fetch(`${baseUrl}/books/${book.id}`, {
      method: "PUT",
      headers: defaultHeaders,
      body: JSON.stringify(book)
    });
    const createdBook = await handleResponse(createBookResponse);
  
    console.log("Created author:", createdAuthor);
    console.log("Created book:", createdBook);
    return { author: createdAuthor, book: createdBook };
  }
  
  // Retrieve a book by ID
  async function retrieveBookById(bookId) {
    const response = await fetch(`${baseUrl}/books/${bookId}`, { headers: { Authorization: authHeader } });
    const book = await handleResponse(response);
  
    console.log("Retrieved book:", book);
  }
  
  // Update an existing book
  async function updateBook(bookId, updatedData) {
    const response = await fetch(`${baseUrl}/books/${bookId}`, {
      method: "PUT",
      headers: defaultHeaders,
      body: JSON.stringify(updatedData)
    });
    const updatedBook = await handleResponse(response);
  
    console.log("Updated book:", updatedBook);
  }
  
  // Delete a book by ID
  async function deleteBookById(bookId) {
    const response = await fetch(`${baseUrl}/books/${bookId}`, {
      method: "DELETE",
      headers: { Authorization: authHeader }
    });
  
    if (response.status === 204) {
      console.log("Book deleted successfully.");
    } else {
      throw new Error("Failed to delete book.");
    }
  }
  
  // Retrieve all books
  async function retrieveAllBooks() {
    const response = await fetch(`${baseUrl}/books`, { headers: { Authorization: authHeader } });
    const books = await handleResponse(response);
  
    console.log("All books:", books);
  }
  
  // Retrieve all books with their corresponding authors
  async function retrieveAllBooksWithAuthors() {
    const response = await fetch(`${baseUrl}/books-with-authors`, { headers: { Authorization: authHeader } });
    const books = await handleResponse(response);
  
    for (const book of books) {
      console.log("Book:", book);
      console.log("Author:", book.author);
    }
  }
  
  // Main execution function
  async function main() {
    try {
      console.log("--- Creating author and book ---");
      const { book } = await createAuthorAndBook();
      const bookId = book.id;
  
      console.log(`\n--- Retrieving book by ID: ${bookId} ---`);
      await retrieveBookById(bookId);
  
      console.log(`\n--- Updating book: ${bookId} ---`);
      const bookToUpdate = { 
        ...book, 
        title: "Updated Title", 
        description: "Updated Description" 
      };
      await updateBook(bookId, bookToUpdate);
  
      console.log("\n--- Retrieving all books after update ---");
      await retrieveAllBooks();

      console.log("\n--- Retrieving all books with their corresponding authors ---");
      await retrieveAllBooksWithAuthors();
  
      console.log(`\n--- Deleting book: ${bookId} ---`);
      await deleteBookById(bookId);
  
      console.log("\n--- Retrieving all books after delete ---");
      await retrieveAllBooks();
    } catch (error) {
      console.error("Error in script execution:", error);
    }
  }
  
  // Run the main execution function
  main();