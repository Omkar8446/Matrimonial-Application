package com.matrimony.service;

import com.matrimony.dto.*;
import com.matrimony.exception.UserNotFoundException;
import com.matrimony.pojos.User;
import com.matrimony.pojos.enums.Role;
import com.matrimony.repository.UserRepo;
import com.matrimony.response.APIResponse;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminServiceImpl implements AdminService {

    @Autowired
    private UserRepo userRepo;
    @Autowired
    private ModelMapper modelMapper;

    @Override
    public List<UserProfileDto> getAllUsers() {
        List<User> users = userRepo.findUsersByRole(Role.USER);

        List<UserProfileDto> userProfileDtos = users.stream()
                .map(u -> {
                    UserProfileDto userProfileDto = new UserProfileDto();

                    userProfileDto.setUserId(u.getUserId());
                    if (u.getCareerDetails() != null) {
                        userProfileDto.setCareerDetailsDto(
                                modelMapper.map(u.getCareerDetails(), CareerDetailsDto.class));
                    }

                    if (u.getKundaliDetails() != null) {
                        userProfileDto.setKundaliDetailsDto(
                                modelMapper.map(u.getKundaliDetails(), KundaliDetailsDto.class));
                    }

                    if (u.getUserDetails() != null) {
                        userProfileDto.setUserDetailsDto(
                                modelMapper.map(u.getUserDetails(), UserDetailsDto.class));
                    }

                    if (u.getUserMedia() != null) {
                        userProfileDto.setUserMediaDto(
                                u.getUserMedia()
                                        .stream()
                                        .map(m -> modelMapper.map(m, UserMediaDto.class))
                                        .collect(Collectors.toList()));
                    }

                    return userProfileDto;
                })
                .collect(Collectors.toList());

        return userProfileDtos;
    }

    @Override
    public APIResponse deleteAUser(Long id) {
        User user = userRepo.findById(id).
                orElseThrow(()-> new UserNotFoundException("User Not Found"));
        userRepo.delete(user);
        return new APIResponse("User Deleted Successfully");
    }

}
