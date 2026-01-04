package com.matrimony.controller;

import com.matrimony.dto.LoginDto;
import com.matrimony.dto.UserDto;
import com.matrimony.exception.UserNotFoundException;
import com.matrimony.pojos.User;
import com.matrimony.pojos.enums.Role;
import com.matrimony.repository.UserRepo;
import com.matrimony.response.APIResponse;
import com.matrimony.response.JwtResponse;
import com.matrimony.response.LoginResponse;
import com.matrimony.service.UserAuthService;
import com.matrimony.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/user")
public class UserAuthController {

    @Autowired
    private UserAuthService userAuthService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepo userRepo;


    @PostMapping("/register")
    public ResponseEntity<APIResponse> registerUser(@RequestBody UserDto userDto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userAuthService.registerUser(userDto));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginDto loginDto) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginDto.getUsername(),loginDto.getPassword())
        );
        User user = userRepo.findByUsername(loginDto.getUsername()).get();
//                .orElseThrow(() -> new UserNotFoundException("User not found"));
        String token = jwtUtil.generateToken(user.getUsername(), Role.valueOf(user.getRole().name()));

        return ResponseEntity.ok(new LoginResponse(user.getUserId(),user.getUsername(), "Login Successful", token,user.getRole()));
    }
}
