package com.matrimony.service;

import com.matrimony.dto.UserProfileDto;
import com.matrimony.response.APIResponse;
import org.jspecify.annotations.Nullable;

import java.util.List;

public interface AdminService {
    List<UserProfileDto> getAllUsers();

     APIResponse deleteAUser(Long id);
}
