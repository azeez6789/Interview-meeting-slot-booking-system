package com.gamage.booking.controller;

import com.gamage.booking.dto.AccountLoginRequest;
import com.gamage.booking.dto.AccountResponse;
import com.gamage.booking.dto.AccountSignupRequest;
import com.gamage.booking.dto.AccountUpdateRequest;
import com.gamage.booking.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public AccountResponse signup(@Valid @RequestBody AccountSignupRequest request) {
        return AccountResponse.from(accountService.createAccount(request));
    }

    @PostMapping("/login")
    public AccountResponse login(@Valid @RequestBody AccountLoginRequest request) {
        return AccountResponse.from(accountService.login(request));
    }

    @PutMapping("/{accountId}")
    public AccountResponse updateAccount(
            @PathVariable Long accountId,
            @Valid @RequestBody AccountUpdateRequest request) {
        return AccountResponse.from(accountService.updateAccount(accountId, request));
    }
}
