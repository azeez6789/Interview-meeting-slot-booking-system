package com.gamage.booking.dto;

import com.gamage.booking.entity.Account;

public record AccountResponse(Long id, String fullName, String email) {
    public static AccountResponse from(Account account) {
        return new AccountResponse(account.getId(), account.getFullName(), account.getEmail());
    }
}
