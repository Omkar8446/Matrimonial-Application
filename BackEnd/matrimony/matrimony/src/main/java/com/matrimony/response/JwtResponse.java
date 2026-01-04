package com.matrimony.response;


import com.matrimony.pojos.enums.Role;
import lombok.*;
import org.springframework.beans.factory.annotation.Autowired;

@Getter
@Setter
@ToString
@AllArgsConstructor
@NoArgsConstructor
public class JwtResponse {
    private String message;
    private String token;
    private Role role;

}

