package com.matrimony.dto;

import jakarta.persistence.Column;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.Date;

@Getter
@Setter
@ToString
public class UserDetailsDto {

    private String firstName;
    private String lastName;
    private String city;
    private String state;
    private Date dateOfBirth;
    private Integer age;
    private Double height;
    private Double weight;
    private String fatherName;
    private String motherName;
    private String fatherNumber;
    private String motherNumber;
    private String  bloodType;
}
