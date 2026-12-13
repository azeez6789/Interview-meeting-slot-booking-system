package com.gamage.booking.controller;

import com.gamage.booking.entity.Account;
import com.gamage.booking.exception.GlobalExceptionHandler;
import com.gamage.booking.service.AccountService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AccountController.class)
@Import(GlobalExceptionHandler.class)
class AccountControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AccountService accountService;

    @Test
    void createsAccountWithoutReturningPassword() throws Exception {
        Account account = new Account("Azeez", "azeez@example.com", "hashed-password");
        account.setId(1L);
        when(accountService.createAccount(any())).thenReturn(account);

        mockMvc.perform(post("/api/accounts/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName": "Azeez",
                                  "email": "azeez@example.com",
                                  "password": "Secure-password1"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.fullName").value("Azeez"))
                .andExpect(jsonPath("$.email").value("azeez@example.com"))
                .andExpect(jsonPath("$.password").doesNotExist())
                .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }

    @Test
    void logsInAndReturnsPublicAccountDetails() throws Exception {
        Account account = new Account("Azeez", "azeez@example.com", "hashed-password");
        account.setId(1L);
        when(accountService.login(any())).thenReturn(account);

        mockMvc.perform(post("/api/accounts/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "azeez@example.com",
                                  "password": "secure-password"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value("Azeez"))
                .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }

    @Test
    void rejectsInvalidSignupDetails() throws Exception {
        mockMvc.perform(post("/api/accounts/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName": "",
                                  "email": "not-an-email",
                                  "password": "short"
                                }
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    void rejectsSignupPasswordsWithoutTheRequiredLengthAndCharacterMix() throws Exception {
        for (String password : new String[] {
                "Short1aB",
                "alllowercase1",
                "ALLUPPERCASE1",
                "NoDigitsHere"
        }) {
            mockMvc.perform(post("/api/accounts/signup")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {
                                      "fullName": "Azeez",
                                      "email": "azeez@example.com",
                                      "password": "%s"
                                    }
                                    """.formatted(password)))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.message").exists());
        }
    }
}
