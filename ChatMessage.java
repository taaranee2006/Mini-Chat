package com.example.mini_chat.dto;

import lombok.Data;

@Data
public class ChatMessage {
    private String content;
    private String receiverUsername;
}

