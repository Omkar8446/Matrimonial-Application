package com.matrimony.service;

import com.matrimony.dto.UserFilterDto;
import com.matrimony.response.APIResponse;
import org.jspecify.annotations.Nullable;

import java.util.List;

public interface UserLikeService {
    APIResponse userLike(Long likerId, Long likedId);

     List<UserFilterDto> getUsersWhoILiked(Long userId);

     List<UserFilterDto> getUsersWhoLikedMe(Long userId);

     APIResponse unlikeUser(Long likerId, Long likedId);
}
