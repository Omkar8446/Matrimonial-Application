package com.matrimony.service;

import com.matrimony.dto.UserDto;
import com.matrimony.dto.UserProfileDto;
import com.matrimony.pojos.User;
import com.matrimony.response.APIResponse;


public interface UserProfileService {

     APIResponse saveUserProfile(UserProfileDto userProfileDto);

    UserProfileDto getUserProfile(Long id);

     APIResponse updateUserProfile(UserProfileDto userProfileDto);
}
