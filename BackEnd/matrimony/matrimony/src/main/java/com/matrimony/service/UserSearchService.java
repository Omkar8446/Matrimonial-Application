package com.matrimony.service;

import com.matrimony.dto.UserFilterDto;
import com.matrimony.pojos.enums.Gender;
import com.matrimony.pojos.enums.Manglik;
import org.jspecify.annotations.Nullable;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface UserSearchService {


    List<UserFilterDto> getUserProfileByParamters(Integer minAge, Integer maxAge, Gender gender,String caste,Manglik manglik );

}
