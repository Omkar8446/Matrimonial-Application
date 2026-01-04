package com.matrimony.controller;

import com.matrimony.dto.UserDto;
import com.matrimony.dto.UserProfileDto;
import com.matrimony.pojos.User;
import com.matrimony.response.APIResponse;
import com.matrimony.service.AdminService;
import com.matrimony.service.UserProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user/profile")
public class UserProfileController {

    @Autowired
    UserProfileService userProfileService;


    @PostMapping("/save")
    public ResponseEntity<APIResponse> saveUserProfile(@RequestBody UserProfileDto userProfileDto) {
        return ResponseEntity.ok(userProfileService.saveUserProfile(userProfileDto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserProfileDto> getUserProfile(@PathVariable Long id) {
        return ResponseEntity.ok(userProfileService.getUserProfile(id));
    }
    @PatchMapping("/update")
    public ResponseEntity<APIResponse> updateUserProfile(@RequestBody UserProfileDto userProfileDto) {
        return ResponseEntity.ok(userProfileService.updateUserProfile(userProfileDto));
    }
}
