package com.example.chat.controller;

import com.example.chat.dto.ChatDto;
import com.example.chat.entity.ChatMessage;
import com.example.chat.service.ChatMessageService;
import com.example.chat.service.OpenAIService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final OpenAIService openAIService;
    private final ChatMessageService chatMessageService;

    @PostMapping("/send")
    public ResponseEntity<?> sendMessage(@RequestBody ChatDto.ChatRequest request) {
        log.info("Received message from openid: {}", request.getOpenid());
        try {
            String aiResponse = openAIService.chat(request.getMessage());
            
            ChatMessage chatMessage = new ChatMessage();
            chatMessage.setOpenid(request.getOpenid());
            chatMessage.setUserMessage(request.getMessage());
            chatMessage.setAiResponse(aiResponse);
            
            chatMessageService.saveChatMessage(chatMessage);
            
            return ResponseEntity.ok(Map.of("response", aiResponse));
        } catch (Exception e) {
            log.error("Error in sendMessage", e);
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/history")
    public ResponseEntity<List<ChatMessage>> getHistory(@RequestParam String openid) {
        return ResponseEntity.ok(chatMessageService.getChatHistory(openid));
    }
}
