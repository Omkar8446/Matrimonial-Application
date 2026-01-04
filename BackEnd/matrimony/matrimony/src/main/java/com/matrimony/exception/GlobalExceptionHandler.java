package com.matrimony.exception;

import com.matrimony.dto.UserDto;
import com.matrimony.response.APIResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler({UserNotFoundException.class})
    public ResponseEntity<APIResponse> handelUserNotFoundException(UserNotFoundException userNotFoundException){
        APIResponse apiResponse = new APIResponse(userNotFoundException.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(apiResponse);
    }

    @ExceptionHandler({InvalidPasswordException.class})
    public ResponseEntity<APIResponse> handelInvalidPasswordException(InvalidPasswordException invalidPasswordException){
        APIResponse apiResponse = new APIResponse(invalidPasswordException.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(apiResponse);
    }

    @ExceptionHandler({DuplicateUserNameException.class})
    public ResponseEntity<APIResponse> handelDuplicateUserNameException(DuplicateUserNameException duplicateUserNameException){
        APIResponse apiResponse = new APIResponse(duplicateUserNameException.getMessage());
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(apiResponse);
    }

    @ExceptionHandler({DuplicationEmailException.class})
    public ResponseEntity<APIResponse> handelException(DuplicationEmailException duplicationEmailException){
        APIResponse apiResponse = new APIResponse(duplicationEmailException.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(apiResponse);
    }
}
