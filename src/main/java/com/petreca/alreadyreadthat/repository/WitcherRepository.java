package com.petreca.alreadyreadthat.repository;

import com.petreca.alreadyreadthat.model.Witcher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WitcherRepository extends JpaRepository<Witcher, Long> {

    // Spring Data JPA cria a query automaticamente baseada no nome do método
    Optional<Witcher> findByName(String name);
    List<Witcher> findTop10ByOrderByXpPointsDesc();
}
