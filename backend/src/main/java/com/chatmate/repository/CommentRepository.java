package com.chatmate.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.chatmate.models.Comment;

public interface CommentRepository extends JpaRepository<Comment, Integer> {

}
