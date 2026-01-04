package com.matrimony.service;

import com.matrimony.dto.LoginDto;
import com.matrimony.dto.UserDto;
import com.matrimony.pojos.User;
import com.matrimony.response.APIResponse;
import com.matrimony.response.LoginResponse;

public interface UserAuthService {

    public APIResponse registerUser(UserDto userDto);
//    public LoginResponse loginUser(LoginDto loginDto);
}
