package com.matrimony.repository;

import com.matrimony.pojos.User;
import com.matrimony.pojos.UserLike;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserLikeRepo extends JpaRepository<UserLike, Long> {


    List<UserLike> findByLikerUserId(Long userId);

    List<UserLike> findByLikedUserId(Long userId);

    void deleteByLikedUserIdAndLikerUserId(Long likedId, Long likedId1);
}
