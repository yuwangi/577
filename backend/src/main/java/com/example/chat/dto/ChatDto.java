package com.example.chat.dto;

import lombok.Data;

public class ChatDto {
    @Data
    public static class LoginRequest {
        private String code;
        private String nickname;
        private String avatarUrl;
    }

    @Data
    public static class ChatRequest {
        private String openid;
        private String message;
    }
}
