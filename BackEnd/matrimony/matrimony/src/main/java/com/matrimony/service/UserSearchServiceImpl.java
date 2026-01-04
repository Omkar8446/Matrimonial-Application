package com.matrimony.service;

import com.matrimony.dto.UserFilterDto;
import com.matrimony.exception.UserNotFoundException;
import com.matrimony.pojos.User;
import com.matrimony.pojos.UserDetails;
import com.matrimony.pojos.enums.Gender;
import com.matrimony.pojos.enums.Manglik;
import com.matrimony.repository.UserDetailsRepo;
import com.matrimony.repository.UserRepo;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;



@Transactional
@Service
public class UserSearchServiceImpl implements UserSearchService {

    @Autowired
    private UserRepo userRepo;
    @Autowired
    private UserDetailsRepo  userDetailsRepo;
    @Autowired
    private ModelMapper modelMapper;

    @Override
    public List<UserFilterDto> getUserProfileByParamters(Integer minAge, Integer maxAge, Gender gender, String caste, Manglik manglik ) {
        List<User> users=new ArrayList<>();


        if(minAge != null && maxAge != null && gender != null && caste != null && manglik != null) {
            users=userRepo.findUsersByAgeRangeAndGenderAndCasteAndManglik(minAge, maxAge, gender,caste,manglik);
        }
       else if(minAge != null && maxAge != null && gender != null && manglik != null) {
            users=userRepo.findUsersByAgeRangeAndGenderAndManglik(minAge, maxAge, gender,manglik);
        }
        else if(minAge != null && maxAge != null && gender != null && caste != null ) {
            users=userRepo.findUsersByAgeRangeAndGenderAndCaste(minAge, maxAge,gender,caste);
        }
        else if(minAge != null && maxAge != null   && caste != null && manglik != null) {
            users=userRepo.findUsersByAgeRangeAndCasteAndManglik(minAge, maxAge,caste,manglik);
        }
        else if( gender != null && caste != null && manglik != null) {
            users=userRepo.findUsersByGenderAndCasteAndManglik(gender,caste,manglik);
        }
        else if(minAge != null && maxAge != null  && manglik != null) {
            users=userRepo.findUsersByAgeRangeAndManglik(minAge, maxAge,manglik);
        }
        else if(minAge != null && maxAge != null && caste != null) {
            users=userRepo.findUsersByAgeRangeAndCaste(minAge, maxAge,caste);
        }
        else  if(gender != null && caste != null) {
            users=userRepo.findUsersByGenderAndCaste(gender,caste);
        }
        else  if( gender != null && manglik != null) {
            users=userRepo.findUsersByGenderAndManglik(gender,manglik);
        }
        else if (minAge != null && maxAge != null && gender != null) {
            users = userRepo.findUsersByAgeRangeAndGender(minAge, maxAge, gender);
        }
        else if(caste != null && manglik != null)
        {
            users=userRepo.findUsersByCasteAndManglik(caste,manglik);
        }
        else if (minAge != null && maxAge != null) {
            users = userRepo.findUsersByAgeRange(minAge, maxAge);
        }
        else if (gender != null) {
            users = userRepo.findByGender(gender);
        }
        else if (caste != null) {
            users=userRepo.findUsersByCaste(caste);
        }
        else if(manglik != null) {
            users=userRepo.findUsersByManglik(manglik);
        }
        else {
            System.out.println("⚠️ NO FILTERS → RETURNING ALL USERS");

            users = userRepo.findAll();
        }

        List<UserFilterDto> userFilterDtos=users.stream()
        .map(u -> {
                UserFilterDto userFilterDto=modelMapper.map(u.getUserDetails(),UserFilterDto.class);
            userFilterDto.setGender(u.getGender());
            userFilterDto.setManglik(u.getKundaliDetails().getManglik());
            // ✅ ADD THIS BLOCK
            if (u.getUserMedia() != null && !u.getUserMedia().isEmpty()) {
                userFilterDto.setPhotoUrl(u.getUserMedia().get(0).getPhotoUrl());
            } else {
                userFilterDto.setPhotoUrl(null);
            }
            System.out.println(
                    "📸 Backend photoUrl for " +
                            u.getUserDetails().getFirstName() +
                            " = " + userFilterDto.getPhotoUrl()
            );
            return userFilterDto;
        })
                .collect(Collectors.toList());



        return userFilterDtos;
    }


}
