package com.matrimony.pojos;

import com.matrimony.pojos.enums.JobType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class CareerDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  Long careerId;

    @Column(length = 150)
    private String education;

    @Enumerated(EnumType.STRING)
    private JobType jobType;

    @Column(length = 100)
    private String companyName;

    private Double annualIncome;

    @Column(length = 100)
    private String workLocation;


}
