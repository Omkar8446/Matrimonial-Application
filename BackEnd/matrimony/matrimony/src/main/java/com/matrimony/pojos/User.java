package com.matrimony.pojos;

import com.matrimony.pojos.enums.Gender;
import com.matrimony.pojos.enums.Role;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@ToString(exclude = {"userDetails", "kundaliDetails", "userMedia","careerDetails"})
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @Column(length = 12, unique = true)
    private String username;

    @Column(length = 100, nullable = false)
    private String password;

    @Column(length = 30, nullable = false, unique = true)
    private String email;

    @Column(length = 10)
    private String phoneNumber;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    @Enumerated(EnumType.STRING)
    private Role role;

    @OneToOne(cascade = CascadeType.ALL,orphanRemoval = true)
    @JoinColumn(name = "user_details_id")
    private UserDetails  userDetails;

    @OneToOne(cascade = CascadeType.ALL,orphanRemoval = true)
    @JoinColumn(name = "_kundali_id")
    private KundaliDetails  kundaliDetails;

    @OneToMany(cascade = CascadeType.ALL,orphanRemoval = true,fetch =  FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private List<UserMedia> userMedia=new ArrayList<>();

    @OneToOne(cascade = CascadeType.ALL,orphanRemoval = true)
    @JoinColumn(name = "details_id")
    private CareerDetails  careerDetails;




}
