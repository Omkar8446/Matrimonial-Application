package com.matrimony.controller;

import com.matrimony.dto.UserFilterDto;
import com.matrimony.dto.UserProfileDto;
import com.matrimony.pojos.enums.Gender;
import com.matrimony.pojos.enums.Manglik;
import com.matrimony.service.AdminService;
import com.matrimony.service.UserProfileService;
import com.matrimony.service.UserSearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@RestController
@RequestMapping("/user/search")
public class UserSearchController {
    @Autowired
    UserSearchService userSearchService;
    @Autowired
    private AdminService adminService;

    @GetMapping("/filter")
    public ResponseEntity<List<UserFilterDto>> getUserProfileByAge(@RequestParam(required = false) Integer minAge, @RequestParam(required = false) Integer maxAge, @RequestParam(required = false) Gender gender
            , @RequestParam(required = false) String caste, @RequestParam(required = false) Manglik manglik) {

        return ResponseEntity.ok(userSearchService.getUserProfileByParamters(minAge, maxAge, gender, caste, manglik));
    }


}

