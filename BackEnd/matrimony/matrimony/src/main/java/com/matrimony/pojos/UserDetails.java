package com.matrimony.pojos;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.Date;

@Entity
@Getter
@Setter
@ToString
public class UserDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userDetailsId;

    @Column(length = 20)
    private String firstName;

    @Column(length = 20)
    private String lastName;

    @Column(length = 30)
    private String city;

    @Column(length = 30)
    private String state;

    @Column(length = 10)
    private Date dateOfBirth;

    @Column(length = 3)
    private int age;

    @Column(length = 10)
    private Double height;

    @Column(length = 10)
    private Double weight;

    @Column(length = 20)
    private String fatherName;

    @Column(length = 20)
    private String motherName;

    @Column(length = 20)
    private String fatherNumber;

    @Column(length = 20)
    private String motherNumber;

    private String  bloodType;

    @Column(length = 500)
    private String expectation;

    @Column(length = 100)
    private String hobbies;

    @Column(length = 150)
    private String fatherEducation;

    @Column(length = 150)
    private String motherEducation;

    private int brotherCount;

    private int sisterCount;
}
