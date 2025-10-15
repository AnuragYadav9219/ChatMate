package com.chatmate.config;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.security.core.Authentication;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

public class JwtProvider {

    private static SecretKey key = Keys.hmacShaKeyFor(JwtConstant.SECRET_KEY.getBytes());

    public static String generateToken(Authentication auth) {

        // String jwt = Jwts.builder()
        // .setIssuer("Lucifer")
        // .setIssuedAt(new Date())
        // .setExpiration(new Date(new Date().getTime() + 86400000))
        // .claim("email", auth.getName())
        // .signWith(key)
        // .compact();

         return Jwts.builder()
                .setSubject(auth.getName()) // email or username
                .setIssuer("Lucifer")
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 1 day
                .signWith(key)
                .compact();

    }

    // public static String getEmailFromJwtToken(String jwt) {
    // Claims claims = Jwts.parserBuilder()
    // .setSigningKey(key)
    // .build()
    // .parseClaimsJws(jwt)
    // .getBody();

    // return String.valueOf(claims.get("email"));
    // }

    public static String getEmailFromJwtToken(String jwt) {
        if (jwt == null || jwt.isBlank())
            return null;

        // ✅ Remove Bearer prefix only if present
        if (jwt.startsWith("Bearer ")) {
            jwt = jwt.substring(7);
        }

        Claims claims = Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(jwt)
                .getBody();

        return claims.getSubject(); // or "email", depending on how you created the token
    }

}
