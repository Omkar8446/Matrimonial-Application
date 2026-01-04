package com.matrimony.controller;

import com.matrimony.dto.UserFilterDto;
import com.matrimony.response.APIResponse;
import com.matrimony.service.UserLikeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserLikeController {

    @Autowired
    private UserLikeService userLikeService;

    @PostMapping("/like")
    public ResponseEntity<APIResponse> likeUser(@RequestParam Long likerId, @RequestParam Long likedId) {
        return ResponseEntity.ok(userLikeService.userLike(likerId, likedId));
    }

    @GetMapping("/sent")
    public ResponseEntity<List<UserFilterDto>> getUsersWhoILiked(@RequestParam Long userId) {
        return ResponseEntity.ok(userLikeService.getUsersWhoILiked(userId));
    }


    @GetMapping("/received")
    public ResponseEntity<List<UserFilterDto>> getUsersWhoLikedMe(@RequestParam Long userId) {
        return ResponseEntity.ok(userLikeService.getUsersWhoLikedMe(userId));
    }

    @DeleteMapping("/unlike")
    public ResponseEntity<APIResponse> unlikeUser(@RequestParam Long likerId, @RequestParam Long likedId) {
        return ResponseEntity.ok(userLikeService.unlikeUser(likerId, likedId));
    }
}