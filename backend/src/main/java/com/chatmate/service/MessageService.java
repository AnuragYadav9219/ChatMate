package com.chatmate.service;

import java.util.List;

import com.chatmate.models.Message;
import com.chatmate.models.User;

public interface MessageService {
    
    public Message creatMessage(User user, Integer chatId, Message req) throws Exception;

    public List<Message> findChatsMessages(Integer chatId) throws Exception;
}
