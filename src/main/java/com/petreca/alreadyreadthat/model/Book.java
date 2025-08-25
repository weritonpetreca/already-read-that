package com.petreca.alreadyreadthat.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private int pages;

    @Column(name = "book_genre")
    @Enumerated(EnumType.STRING)
    private BookGenre genre;
}
