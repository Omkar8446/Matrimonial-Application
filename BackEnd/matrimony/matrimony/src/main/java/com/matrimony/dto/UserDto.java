package com.matrimony.dto;

import com.matrimony.pojos.enums.Gender;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class UserDto {
    private String username;
    private String password;
    private String email;
    private String phoneNumber;
    private Gender gender;
}
