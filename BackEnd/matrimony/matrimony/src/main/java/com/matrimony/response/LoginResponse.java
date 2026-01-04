package com.matrimony.response;

import com.matrimony.pojos.enums.Role;
import jdk.jfr.Timestamp;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
@AllArgsConstructor
public class LoginResponse {

    private Long id;
    private String username;
    private String message;
    private String token;
    private Role role;
}
