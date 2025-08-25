package com.petreca.alreadyreadthat.controller;

import com.petreca.alreadyreadthat.model.Witcher;
import com.petreca.alreadyreadthat.repository.WitcherRepository;
import com.petreca.alreadyreadthat.service.GamificationService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/witcher")
@AllArgsConstructor
public class WitcherController {

    private final GamificationService gamificationService;
    private final WitcherRepository witcherRepository;

    @PostMapping("/{witcherId}/sign-as-read/{bookId}")
    public ResponseEntity<Void> signAsRead(@PathVariable Long witcherId, @PathVariable Long bookId) {
        gamificationService.signAsRead(witcherId, bookId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Witcher> getWitcherProfile(@PathVariable Long id) {
        return witcherRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/ranking")
    public List<Witcher> getRanking() {
        return witcherRepository.findTop10ByOrderByXpPointsDesc();
    }
}
