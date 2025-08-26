package com.petreca.alreadyreadthat.controller;

import com.petreca.alreadyreadthat.model.Witcher;
import com.petreca.alreadyreadthat.repository.WitcherRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@AllArgsConstructor
public class AuthController {

    private final WitcherRepository witcherRepository;

    @PostMapping("/login")
    public ResponseEntity<Witcher> login(@RequestBody Map<String, String> credentials) {
        String name = credentials.get("name");
        String password = credentials.get("password");
        return witcherRepository.findByName(name)
                .filter(witcher -> witcher.getPassword().equals(password))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(401).build());
    }
}
