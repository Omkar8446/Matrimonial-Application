package com.matrimony.service;

import com.matrimony.dto.UserFilterDto;
import com.matrimony.exception.UserNotFoundException;
import com.matrimony.pojos.User;
import com.matrimony.pojos.UserLike;
import com.matrimony.repository.UserLikeRepo;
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
public class UserLikeServiceImpl implements UserLikeService {

    @Autowired
    private UserRepo  userRepo;
    @Autowired
    private UserLikeRepo userLikeRepo;
    @Autowired
    private ModelMapper modelMapper;

    public APIResponse userLike(Long likerId, Long likedId) {
        User likerUser=userRepo.findById(likerId)
                .orElseThrow(()-> new UserNotFoundException(" Liker User not found"));
        User likedUser=userRepo.findById(likedId)
                .orElseThrow(()-> new UserNotFoundException(" Liked User not found"));
        UserLike likedUserLike=new UserLike();
        likedUserLike.setLiked(likedUser);
        likedUserLike.setLiker(likerUser);
        userLikeRepo.save(likedUserLike);
        return new APIResponse("User Profile Liked Successfully");
    }

    @Override
    public List<UserFilterDto> getUsersWhoILiked(Long userId) {
        List<UserLike> usersLikeList=userLikeRepo.findByLikerUserId(userId);
        List<User> users=usersLikeList.stream()
                .map(ul -> ul.getLiked())
                .collect(Collectors.toList());
        List<UserFilterDto> userFilterDtos =users.stream()
                .map(u -> {
                    UserFilterDto userFilterDto=modelMapper.map(u.getUserDetails(),UserFilterDto.class);
                    userFilterDto.setGender(u.getGender());

                    return userFilterDto;
                })
                .collect(Collectors.toList());
        return  userFilterDtos;
    }

    @Override
    public List<UserFilterDto> getUsersWhoLikedMe(Long userId) {
        List<UserLike> usersLikeList=userLikeRepo.findByLikedUserId(userId);
        List<User> users=usersLikeList.stream()
                .map(ul -> ul.getLiked())
                .collect(Collectors.toList());
        List<UserFilterDto> userFilterDtos =users.stream()
                .map(u -> {
                    UserFilterDto userFilterDto=modelMapper.map(u.getUserDetails(),UserFilterDto.class);
                    userFilterDto.setGender(u.getGender());

                    return userFilterDto;
                })
                .collect(Collectors.toList());
        return  userFilterDtos;
    }

    @Override
    public APIResponse unlikeUser(Long likerId, Long likedId) {
        User likerUser=userRepo.findById(likerId)
                .orElseThrow(()-> new UserNotFoundException(" Liker User not found"));
        User likedUser=userRepo.findById(likedId)
                .orElseThrow(()-> new UserNotFoundException(" Liked User not found"));
        userLikeRepo.deleteByLikedUserIdAndLikerUserId(likedId,likerId);
        return new APIResponse("User Profile Unliked Successfully");
    }
}
