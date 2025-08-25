package com.petreca.alreadyreadthat.repository;

import com.petreca.alreadyreadthat.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
}
