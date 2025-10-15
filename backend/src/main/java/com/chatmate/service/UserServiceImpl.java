package com.chatmate.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.chatmate.config.JwtProvider;
import com.chatmate.exceptions.UserException;
import com.chatmate.models.User;
import com.chatmate.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    UserRepository userRepository;

    @Override
    public User registerUser(User user) {
        User newUser = new User();
        newUser.setId(user.getId());
        newUser.setEmail(user.getEmail());
        newUser.setFirstName(user.getFirstName());
        newUser.setLastName(user.getLastName());
        newUser.setPassword(user.getPassword());

        User savedUser = userRepository.save(newUser);
        return savedUser;
    }

    @Override
    public User findUserById(Integer userId) throws UserException {
        Optional<User> user = userRepository.findById(userId);

        if (user.isPresent()) {
            return user.get();
        }

        throw new UserException("User not exist with userId " + userId);
    }

    @Override
    public User findUserByEmail(String email) {
        User user = userRepository.findByEmail(email);
        return user;
    }

    @Override
    public User followUser(Integer reqUserId, Integer userId2) throws UserException {
        User reqUser = findUserById(reqUserId);
        User user2 = findUserById(userId2);

        user2.getFollowers().add(reqUser.getId());
        reqUser.getFollowings().add(user2.getId());

        userRepository.save(reqUser);
        userRepository.save(user2);

        return reqUser;
    }

    @Override
    public User updateUser(User user, Integer userId) throws UserException {
        Optional<User> user1 = userRepository.findById(userId);

        if (user1.isEmpty()) {
            throw new UserException("User not exist with id " + userId);
        }

        User oldUser = user1.get();

        if (user.getFirstName() != null) {
            oldUser.setFirstName(user.getFirstName());
        }

        if (user.getLastName() != null) {
            oldUser.setLastName(user.getLastName());
        }

        if (user.getEmail() != null) {
            oldUser.setEmail(user.getEmail());
        }

        if (user.getGender() != null) {
            oldUser.setGender(user.getGender());
        }

        User updatedUser = userRepository.save(oldUser);

        return updatedUser;
    }

    @Override
    public List<User> searchUser(String query) {
        return userRepository.searchUser(query);
    }

    // @Override
    // public User findUserByJwt(String jwt) {

    // String email = JwtProvider.getEmailFromJwtToken(jwt);

    // User user = userRepository.findByEmail(email);

    // return user;
    // }

    @Override
    public User findUserByJwt(String jwt) throws UserException {
        // 1️⃣ Decode email from JWT
        String email = JwtProvider.getEmailFromJwtToken(jwt);

        if (email == null || email.isBlank()) {
            System.out.println("❌ JWT does not contain a valid email");
            throw new UserException("Invalid JWT token — email is null");
        }

        // 2️⃣ Find user in database
        User user = userRepository.findByEmail(email);

        if (user == null) {
            System.out.println("❌ No user found for email: " + email);
            throw new UserException("User not found for email: " + email);
        }

        // ✅ For debugging (optional)
        System.out.println("✅ JWT valid for: " + email);

        return user;
    }

}
