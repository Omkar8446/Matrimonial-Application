package com.matrimony.repository;

import com.matrimony.pojos.User;
import com.matrimony.pojos.enums.Gender;
import com.matrimony.pojos.enums.Manglik;
import com.matrimony.pojos.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepo extends JpaRepository<User,Long> {
    boolean existsByEmail(String email);
    boolean existsByUsername(String username);
    Optional<User> findByUsername(String username);
    @Query("SELECT u FROM User u JOIN u.userDetails ud WHERE ud.age BETWEEN :minAge AND :maxAge")
    List<User> findUsersByAgeRange(int minAge, int maxAge);

    List<User> findByGender(Gender gender);

    @Query("SELECT u FROM User u JOIN u.userDetails ud where ud.age BETWEEN :minAge AND :maxAge AND u.gender= :gender")
    List<User> findUsersByAgeRangeAndGender(Integer minAge, Integer maxAge, Gender gender);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where ud.age BETWEEN :minAge AND :maxAge AND u.gender= :gender AND kd.caste=:caste AND kd.manglik=:manglik")
    List<User> findUsersByAgeRangeAndGenderAndCasteAndManglik(Integer minAge, Integer maxAge, Gender gender, String caste, Manglik manglik);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where ud.age BETWEEN :minAge AND :maxAge AND u.gender= :gender AND kd.caste=:caste")
    List<User> findUsersByAgeRangeAndGenderAndCaste(Integer minAge, Integer maxAge, Gender gender, String caste);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where ud.age BETWEEN :minAge AND :maxAge AND u.gender= :gender AND kd.manglik=:manglik")
    List<User> findUsersByAgeRangeAndGenderAndManglik(Integer minAge, Integer maxAge, Gender gender,  Manglik manglik);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where ud.age BETWEEN :minAge AND :maxAge  AND kd.caste=:caste AND kd.manglik=:manglik")
    List<User> findUsersByAgeRangeAndCasteAndManglik(Integer minAge, Integer maxAge, String caste, Manglik manglik);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where u.gender= :gender AND kd.caste=:caste AND kd.manglik=:manglik")
    List<User> findUsersByGenderAndCasteAndManglik(Gender gender, String caste, Manglik manglik);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where ud.age BETWEEN :minAge AND :maxAge AND kd.manglik=:manglik")
    List<User> findUsersByAgeRangeAndManglik(Integer minAge, Integer maxAge, Manglik manglik);

    @Query("SELECT u FROM User u JOIN u.userDetails ud JOIN u.kundaliDetails kd where ud.age BETWEEN :minAge AND :maxAge AND kd.caste=:caste")
    List<User> findUsersByAgeRangeAndCaste(Integer minAge, Integer maxAge, String caste);

    @Query("SELECT u FROM User u JOIN  u.kundaliDetails kd where  u.gender= :gender AND kd.manglik=:manglik")
    List<User> findUsersByGenderAndCaste(Gender gender, String caste);

    @Query("SELECT u FROM User u JOIN  u.kundaliDetails kd where  kd.caste=:caste AND kd.manglik=:manglik")
    List<User> findUsersByCasteAndManglik(String caste, Manglik manglik);

    @Query("SELECT u FROM User u JOIN u.kundaliDetails kd where  u.gender= :gender AND kd.manglik=:manglik")
    List<User> findUsersByGenderAndManglik(Gender gender, Manglik manglik);

    @Query("SELECT u FROM User u JOIN  u.kundaliDetails kd where kd.caste=:caste")
    List<User> findUsersByCaste(String caste);

    @Query("SELECT u FROM User u JOIN  u.kundaliDetails kd where  kd.manglik=:manglik")
    List<User> findUsersByManglik(Manglik manglik);



    @Query("SELECT u FROM User u WHERE u.role = :role")
    List<User> findUsersByRole(Role role);
    }
