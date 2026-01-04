package com.matrimony.service;

import com.matrimony.dto.LoginDto;
import com.matrimony.dto.UserDto;
import com.matrimony.exception.DuplicateUserNameException;
import com.matrimony.exception.DuplicationEmailException;
import com.matrimony.exception.InvalidPasswordException;
import com.matrimony.exception.UserNotFoundException;
import com.matrimony.pojos.User;
import com.matrimony.pojos.enums.Role;
import com.matrimony.repository.UserRepo;
import com.matrimony.response.APIResponse;
import com.matrimony.response.LoginResponse;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class UserAuthServiceImpl implements UserAuthService {

    @Autowired
    UserRepo userRepo;
    @Autowired
    ModelMapper modelMapper;
    @Autowired
    BCryptPasswordEncoder passwordEncoder;

    @Override
    public APIResponse registerUser(UserDto userDto) {
//        System.out.println(userDto);
        if (userRepo.existsByEmail(userDto.getEmail())) {
            throw new DuplicationEmailException("Email Already Exists");
        } else if (userRepo.existsByUsername(userDto.getUsername())) {
            throw new DuplicateUserNameException("Username Already Exists");
        }
        User user = modelMapper.map(userDto, User.class);
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        user.setRole(Role.USER);
        userRepo.save(user);
        return new APIResponse("Register Successfully");
    }

//    @Override
//    public LoginResponse loginUser(LoginDto loginDto)
//    {
//        User user = userRepo.findByUsername(loginDto.getUsername())
//                .orElseThrow(() -> new UserNotFoundException("username_not_found"));
//
//        if (!passwordEncoder.matches(loginDto.getPassword(), user.getPassword())) {
//            throw new InvalidPasswordException("invalid_password");
//        }
//        return new LoginResponse(user.getUserId(), user.getUsername(),"Login Successful",user.getRole());
//
//    }
//
}
