package com.petreca.alreadyreadthat.service;

import com.petreca.alreadyreadthat.model.Book;
import com.petreca.alreadyreadthat.model.BookGenre;
import com.petreca.alreadyreadthat.model.Trophy;
import com.petreca.alreadyreadthat.model.Witcher;
import com.petreca.alreadyreadthat.repository.BookRepository;
import com.petreca.alreadyreadthat.repository.TrophyRepository;
import com.petreca.alreadyreadthat.repository.WitcherRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class GamificationService {

    private final WitcherRepository witcherRepository;
    private final BookRepository bookRepository;
    private final TrophyRepository trophyRepository;

    private static final int BOOKS_FOR_GENRE_TROPHY = 5;

    @Transactional
    public void signAsRead(Long witcherId, Long bookId) {
        Witcher witcher = witcherRepository.findById(witcherId)
                .orElseThrow(() -> new RuntimeException("Witcher not found"));
        Book book = bookRepository.findById(bookId).orElseThrow(() ->
                new RuntimeException("Book not found"));

        if (witcher.getReadBooks().contains(book)) {
            return; // Já leu, não faz nada
        }

        witcher.getReadBooks().add(book);

        int earnedXP = 1 + (book.getPages() / 100);
        witcher.setXpPoints(witcher.getXpPoints() + earnedXP);

        checkAndAwardTrophy(witcher, book.getGenre());

        witcherRepository.save(witcher);
    }

    private void checkAndAwardTrophy(Witcher witcher, BookGenre genre) {
        long count = witcher.getReadBooks().stream()
                .filter(book -> book.getGenre() == genre).count();

        if (count >= BOOKS_FOR_GENRE_TROPHY) {
            String trophyName = "Master of " + formatGenreForTrophy(genre);
            Trophy trophy = trophyRepository.findByName(trophyName)
                    .orElseGet(() -> trophyRepository.save(new Trophy(trophyName)));
            witcher.getTrophies().add(trophy);
        }
    }

    private String formatGenreForTrophy(BookGenre genre) {
        return Arrays.stream(genre.name().toLowerCase().split("_"))
                .map(word -> Character.toUpperCase(word.charAt(0)) + word.substring(1))
                .collect(Collectors.joining(" "));
    }
}
