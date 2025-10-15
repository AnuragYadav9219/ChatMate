package com.chatmate.service;

import java.util.List;

import com.chatmate.models.Story;
import com.chatmate.models.User;

public interface StoryService {
    
    public Story createStory(Story story, User user);

    public List<Story> findStoryByUserId(Integer userId) throws Exception;
}
