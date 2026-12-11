package com.gamage.booking.service;

import com.gamage.booking.dto.AccountLoginRequest;
import com.gamage.booking.dto.AccountSignupRequest;
import com.gamage.booking.dto.AccountUpdateRequest;
import com.gamage.booking.entity.Account;
import com.gamage.booking.exception.AccountAlreadyExistsException;
import com.gamage.booking.exception.InvalidCredentialsException;
import com.gamage.booking.repository.AccountRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class AccountService {
    private final AccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;

    public AccountService(AccountRepository accountRepository, PasswordEncoder passwordEncoder) {
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public Account createAccount(AccountSignupRequest request) {
        String email = normalizeEmail(request.getEmail());
        if (accountRepository.existsByEmail(email)) {
            throw new AccountAlreadyExistsException();
        }

        Account account = new Account(
                request.getFullName().trim(),
                email,
                passwordEncoder.encode(request.getPassword())
        );

        try {
            return accountRepository.saveAndFlush(account);
        } catch (DataIntegrityViolationException exception) {
            throw new AccountAlreadyExistsException();
        }
    }

    @Transactional(readOnly = true)
    public Account login(AccountLoginRequest request) {
        String email = normalizeEmail(request.getEmail());
        Account account = accountRepository.findByEmail(email)
                .orElseThrow(InvalidCredentialsException::new);

        if (!passwordEncoder.matches(request.getPassword(), account.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }
        return account;
    }

    @Transactional
    public Account updateAccount(Long accountId, AccountUpdateRequest request) {
        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new IllegalArgumentException("Account not found."));

        if (!passwordEncoder.matches(request.getCurrentPassword(), account.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }

        String email = normalizeEmail(request.getEmail());
        if (accountRepository.existsByEmailAndIdNot(email, accountId)) {
            throw new AccountAlreadyExistsException();
        }

        account.setFullName(request.getFullName().trim());
        account.setEmail(email);
        try {
            return accountRepository.saveAndFlush(account);
        } catch (DataIntegrityViolationException exception) {
            throw new AccountAlreadyExistsException();
        }
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
