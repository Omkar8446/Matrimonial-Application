package com.matrimony.repository;

import com.matrimony.pojos.UserDetails;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserDetailsRepo extends JpaRepository<UserDetails,Long> {

}
