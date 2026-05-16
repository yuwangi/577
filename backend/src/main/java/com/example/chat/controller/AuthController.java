package com.example.chat.controller;

import com.example.chat.dto.ChatDto;
import com.example.chat.entity.User;
import com.example.chat.repository.UserRepository;
import com.example.chat.service.WeChatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final WeChatService weChatService;
    private final UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody ChatDto.LoginRequest request) {
        String openid = weChatService.jscode2session(request.getCode());
        
        User user = userRepository.findByOpenid(openid).orElse(new User());
        user.setOpenid(openid);
        user.setNickname(request.getNickname());
        user.setAvatarUrl(request.getAvatarUrl());
        user.setLastLoginTime(LocalDateTime.now());
        
        userRepository.save(user);
        
        return ResponseEntity.ok(Map.of("openid", openid, "user", user));
    }
}
