// Documentação: Este é o contrato que nosso GamificationService deve seguir.
// Cada método @Test define um cenário específico. Usamos Mockito para simular
// o comportamento dos repositórios, isolando a lógica de negócio do acesso a dados.
package com.petreca.alreadyreadthat.service;
import java.util.HashSet;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.petreca.alreadyreadthat.model.Book;
import com.petreca.alreadyreadthat.model.BookGenre;
import com.petreca.alreadyreadthat.model.Trophy;
import com.petreca.alreadyreadthat.model.Witcher;
import com.petreca.alreadyreadthat.repository.BookRepository;
import com.petreca.alreadyreadthat.repository.TrophyRepository;
import com.petreca.alreadyreadthat.repository.WitcherRepository;

@ExtendWith(MockitoExtension.class)
class GamificationServiceTest {
    @Mock private WitcherRepository witcherRepository;
    @Mock private BookRepository bookRepository;
    @Mock private TrophyRepository trophyRepository;

    @InjectMocks
    private GamificationService gamificationService;

    @Test
    void signAsRead_ShouldAddCorrectPoints_ToHugeBook() {
        //Arrange
        Witcher geralt = new Witcher();
        geralt.setId(1L);
        geralt.setXpPoints(10);
        geralt.setReadBooks(new HashSet<>());
        Book hugeBook = new Book();
        hugeBook.setId(101L);
        hugeBook.setPages(350); // Deve dar 1 + 3 = 4 pontos

        when(witcherRepository.findById(1L)).thenReturn(Optional.of(geralt));
        when(bookRepository.findById(101L)).thenReturn(Optional.of(hugeBook));

        // Act
        gamificationService.signAsRead(1L, 101L);

        // Assert
        assertEquals(14, geralt.getXpPoints()); // 10 + 4 = 14
        assertTrue(geralt.getReadBooks().contains(hugeBook));
        verify(witcherRepository).save(geralt);
    }

    @Test
    void signAsRead_ShouldGivesTrophy_AfterFifthBookWithSameGenre(){
        //Arrange
        Witcher ciri = new Witcher();
        ciri.setId(2L);
        ciri.setReadBooks(new HashSet<>());
        ciri.setTrophies(new HashSet<>());

        for (int i = 0; i < 4; i++) {
            Book ancientBook = new Book();
            ancientBook.setId(200L + i);
            ancientBook.setGenre(BookGenre.ALCHEMY);
            ciri.getReadBooks().add(ancientBook);
        }

        Book fifthBook = new Book();
        fifthBook.setId(300L);
        fifthBook.setGenre(BookGenre.ALCHEMY);

        Trophy expectedTrophy = new Trophy("Master of Alchemy");

        when(witcherRepository.findById(2L)).thenReturn(Optional.of(ciri));
        when(bookRepository.findById(300L)).thenReturn(Optional.of(fifthBook));
        when(trophyRepository.findByName("Master of Alchemy")).thenReturn(Optional.empty());
        when(trophyRepository.save(any(Trophy.class))).thenReturn(expectedTrophy);

        // Act
        gamificationService.signAsRead(2L, 300L);

        // Assert
        assertTrue(ciri.getTrophies().contains(expectedTrophy));
        verify(witcherRepository).save(ciri);
    }
}
