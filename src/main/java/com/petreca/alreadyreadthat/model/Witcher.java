package com.petreca.alreadyreadthat.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.HashSet;
import java.util.Set;

@Data
@Entity
public class Witcher {

    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    private Long id;
    private String name;
    private String password;

    @Column(name = "xppoints")
    private int xpPoints;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "witcher_read_books",
            joinColumns = @JoinColumn(name = "witcher_id"),
            inverseJoinColumns = @JoinColumn(name = "book_id"))
    private Set<Book> readBooks = new HashSet<>();

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "witcher_trophies",
            joinColumns = @JoinColumn(name = "witcher_id"),
            inverseJoinColumns = @JoinColumn(name = "trophy_id"))
    private Set<Trophy> trophies = new HashSet<>();
}
