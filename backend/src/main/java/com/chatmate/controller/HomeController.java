package com.chatmate.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {
    
    @GetMapping
    public String home() {
        return "This is Home Controller";
    }
    
    @GetMapping("/home")
    public String home1() {
        return "This is Home2 Controller";
    }
}
