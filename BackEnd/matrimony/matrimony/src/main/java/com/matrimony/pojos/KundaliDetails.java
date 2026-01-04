package com.matrimony.pojos;

import com.matrimony.pojos.enums.Manglik;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalTime;

@Entity
@Getter
@Setter
public class KundaliDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long kundaliId;

    @Column(length = 30)
    private String caste;

    @Column(length = 50)
    private String subCaste;

    @Column(length = 20)
    private String gotra;

    @Column(length = 20)
    private String rashi;

    @Column(length = 20)
    private String nakshatra;

    @Column(length = 10)
    private int charan;

    @Column(length = 30)
    private String nadi;

    @Column(length = 30)
    private String gan;

    @Enumerated(EnumType.STRING)
    private Manglik manglik;

    private LocalTime birthTime;

    @Column(length = 30)
    private String birthPlace;

    @Column(length = 200)
    private String kundaliPhotoUrl;


}
