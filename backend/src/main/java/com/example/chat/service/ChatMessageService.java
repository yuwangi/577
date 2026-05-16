package com.example.chat.service;

import com.example.chat.entity.ChatMessage;
import com.example.chat.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.TimeUnit;

@Slf4j
@Service
@RequiredArgsConstructor
public class ChatMessageService {

    private final ChatMessageRepository chatMessageRepository;
    private final RedisTemplate<String, Object> redisTemplate;

    private static final String CACHE_KEY_PREFIX = "chat:history:";
    private static final long CACHE_TTL_MINUTES = 30;

    public void saveChatMessage(ChatMessage message) {
        // Save to Database
        chatMessageRepository.save(message);
        
        // Invalidate or update Redis cache
        String cacheKey = CACHE_KEY_PREFIX + message.getOpenid();
        redisTemplate.delete(cacheKey);
        log.info("Saved message and invalidated cache for openid: {}", message.getOpenid());
    }

    @SuppressWarnings("unchecked")
    public List<ChatMessage> getChatHistory(String openid) {
        String cacheKey = CACHE_KEY_PREFIX + openid;
        
        // Try to get from Redis
        List<ChatMessage> history = (List<ChatMessage>) redisTemplate.opsForValue().get(cacheKey);
        
        if (history != null) {
            log.info("Retrieved chat history from Redis for openid: {}", openid);
            return history;
        }

        // Fallback to Database
        log.info("Cache miss, retrieving chat history from MySQL for openid: {}", openid);
        history = chatMessageRepository.findByOpenidOrderByCreateTimeDesc(openid);
        
        // Store in Redis
        if (history != null && !history.isEmpty()) {
            redisTemplate.opsForValue().set(cacheKey, history, CACHE_TTL_MINUTES, TimeUnit.MINUTES);
            log.info("Cached chat history in Redis for openid: {}", openid);
        }
        
        return history;
    }
}
