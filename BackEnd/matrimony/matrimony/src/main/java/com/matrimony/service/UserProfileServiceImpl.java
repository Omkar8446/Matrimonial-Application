package com.matrimony.service;

import com.matrimony.dto.*;
import com.matrimony.exception.UserNotFoundException;
import com.matrimony.pojos.*;
import com.matrimony.repository.*;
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
public class UserProfileServiceImpl implements UserProfileService {

    @Autowired
    private ModelMapper modelMapper;
    @Autowired
    private UserDetailsRepo userDetailsRepo;
    @Autowired
    private CareerDetailsRepo careerDetailsRepo;
    @Autowired
    private KundaliDetailsRepo kundaliDetailsRepo;
    @Autowired
    private UserMediaRepo userMediaRepo;
    @Autowired
    private UserRepo userRepo;

    @Override
    public APIResponse saveUserProfile(UserProfileDto userProfileDto) {

        User user = userRepo.findById(userProfileDto.getUserId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        UserDetailsDto userDetailsDto = userProfileDto.getUserDetailsDto();
        user.setUserDetails(modelMapper.map(userDetailsDto, UserDetails.class));

        KundaliDetailsDto kundaliDetailsDto = userProfileDto.getKundaliDetailsDto();
        user.setKundaliDetails(modelMapper.map(kundaliDetailsDto, KundaliDetails.class));

        CareerDetailsDto careerDetailsDto = userProfileDto.getCareerDetailsDto();
        user.setCareerDetails(modelMapper.map(careerDetailsDto, CareerDetails.class));


        List<UserMedia> userMedia = userProfileDto.getUserMediaDto().stream()
                .map(obj -> modelMapper.map(obj, UserMedia.class))
                .collect(Collectors.toList());
        user.getUserMedia().clear();     // Hibernate-friendly update
        user.getUserMedia().addAll(userMedia);

        //Happens due to cascading
        userRepo.save(user);
        return new APIResponse("Data saved successfully");
    }

    @Override
    public UserProfileDto getUserProfile(Long id) {

        User user = userRepo.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User Not Found"));
        UserProfileDto userProfileDto =
                modelMapper.map(user, UserProfileDto.class);

        if (user.getUserDetails() != null) {
            userProfileDto.setUserDetailsDto(
                    modelMapper.map(user.getUserDetails(), UserDetailsDto.class)
            );
        }
        if (user.getCareerDetails() != null) {
            userProfileDto.setCareerDetailsDto(
                    modelMapper.map(user.getCareerDetails(), CareerDetailsDto.class)
            );
        }
        if (user.getKundaliDetails() != null) {
            userProfileDto.setKundaliDetailsDto(
                    modelMapper.map(user.getKundaliDetails(), KundaliDetailsDto.class)
            );
        }
        if (user.getUserMedia() != null && !user.getUserMedia().isEmpty()) {
            userProfileDto.setUserMediaDto(
                    user.getUserMedia()
                            .stream()
                            .map(m -> modelMapper.map(m, UserMediaDto.class))
                            .collect(Collectors.toList())
            );
        }

        return userProfileDto;
    }

    @Override
    public APIResponse updateUserProfile(UserProfileDto userProfileDto) {

        User user = userRepo.findById(userProfileDto.getUserId())
                .orElseThrow(() -> new UserNotFoundException("User Not Found"));


        if (userProfileDto.getUserDetailsDto() != null) {
            UserDetails details = modelMapper.map(userProfileDto.getUserDetailsDto(), UserDetails.class);
            user.setUserDetails(details);
        }

        if (userProfileDto.getCareerDetailsDto() != null) {
            CareerDetails career = modelMapper.map(userProfileDto.getCareerDetailsDto(), CareerDetails.class);
            user.setCareerDetails(career);
        }

        if (userProfileDto.getKundaliDetailsDto() != null) {
            KundaliDetails kundali = modelMapper.map(userProfileDto.getKundaliDetailsDto(), KundaliDetails.class);
            user.setKundaliDetails(kundali);
        }

        if (userProfileDto.getUserMediaDto() != null) {
            user.getUserMedia().clear();
            List<UserMedia> mediaList = userProfileDto.getUserMediaDto()
                    .stream()
                    .map(m -> modelMapper.map(m, UserMedia.class))
                    .collect(Collectors.toList());

            user.getUserMedia().addAll(mediaList);
        }

        userRepo.save(user);

        return new APIResponse("Profile Updated Successfully");
    }
}
