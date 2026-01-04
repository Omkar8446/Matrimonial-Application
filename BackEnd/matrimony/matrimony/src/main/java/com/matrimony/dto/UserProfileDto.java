package com.matrimony.dto;

import com.matrimony.pojos.enums.Gender;
import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.List;

@Getter
@Setter
@ToString
public class UserProfileDto {

    private Long userId;
    private String email;
    private String phoneNumber;
    private Gender gender;
    private UserDetailsDto  userDetailsDto;
    private CareerDetailsDto  careerDetailsDto;
    private KundaliDetailsDto kundaliDetailsDto;
    private List<UserMediaDto> userMediaDto;
}
