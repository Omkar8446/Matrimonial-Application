package com.matrimony.dto;

import com.matrimony.pojos.enums.Manglik;
import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.time.LocalTime;

@Getter
@Setter
@ToString

public class KundaliDetailsDto {

        private String caste;
        private String subCaste;
        private String gotra;
        private String rashi;
        private String nakshatra;
        private Integer charan;
        private String nadi;
        private String gan;
        private Manglik manglik;
        private LocalTime birthTime;
        private String birthPlace;
        private String kundaliPhotoUrl;
}
