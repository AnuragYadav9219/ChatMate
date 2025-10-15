package com.chatmate.service;

import java.util.List;

import com.chatmate.models.Chat;
import com.chatmate.models.User;

public interface ChatService {

    public Chat createChat(User reqUser, User user);

    public Chat findChatById(Integer chatId) throws Exception;

    public List<Chat> findUsersChat(Integer userId);
}


