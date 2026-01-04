package com.matrimony.dto;

import com.matrimony.pojos.enums.JobType;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class CareerDetailsDto {

    private String education;
    private JobType jobType;
    private String companyName;
    private Double annualIncome;
    private String workLocation;
}
