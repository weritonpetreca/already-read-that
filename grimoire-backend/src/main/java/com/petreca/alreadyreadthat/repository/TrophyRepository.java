package com.petreca.alreadyreadthat.repository;

import com.petreca.alreadyreadthat.model.Trophy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TrophyRepository extends JpaRepository<Trophy, Long> {
    Optional<Trophy> findByName(String name);
}
