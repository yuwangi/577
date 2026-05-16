package com.example.chat.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Service
@RequiredArgsConstructor
public class WeChatService {

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${wechat.appid}")
    private String appId;

    @Value("${wechat.secret}")
    private String secret;

    public String jscode2session(String code) {
        String url = String.format(
            "https://api.weixin.qq.com/sns/jscode2session?appid=%s&secret=%s&js_code=%s&grant_type=authorization_code",
            appId, secret, code
        );
        try {
            String response = restTemplate.getForObject(url, String.class);
            JsonNode jsonNode = objectMapper.readTree(response);
            if (jsonNode.has("openid")) {
                return jsonNode.get("openid").asText();
            } else {
                log.error("WeChat login failed: {}", response);
                throw new RuntimeException("WeChat login failed: " + response);
            }
        } catch (Exception e) {
            log.error("Error calling WeChat API", e);
            throw new RuntimeException("WeChat service error");
        }
    }
}
