package com.matrimony.dto;

import com.matrimony.pojos.enums.Gender;
import com.matrimony.pojos.enums.Manglik;
import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.Date;

@Getter
@Setter
@ToString
public class UserFilterDto {

    private Long userId;
    private String firstName;
    private String lastName;
    private Integer age;
    private String city;
    private String caste;
    private Gender gender;
    private Manglik manglik;
    private String photoUrl;
}
