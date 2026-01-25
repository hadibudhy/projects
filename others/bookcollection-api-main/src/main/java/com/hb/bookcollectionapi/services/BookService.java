package com.hb.bookcollectionapi.services;

import java.util.List;
import java.util.Optional;

import com.hb.bookcollectionapi.domain.Book;
import com.hb.bookcollectionapi.domain.BookWithAuthor;

public interface BookService {
    
    boolean isBookExists(Book book);

    Book save(Book book);

    Optional<Book> findById(Long id);

    List<Book> listBooks();

    List<BookWithAuthor> listBooksWithAuthors();

    void deleteBookById(Long id);

    List<Book> findByAuthorId(Long authorId);
}
