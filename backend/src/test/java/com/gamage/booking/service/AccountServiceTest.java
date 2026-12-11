package com.gamage.booking.service;

import com.gamage.booking.dto.AccountLoginRequest;
import com.gamage.booking.dto.AccountSignupRequest;
import com.gamage.booking.dto.AccountUpdateRequest;
import com.gamage.booking.entity.Account;
import com.gamage.booking.repository.AccountRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AccountServiceTest {
    @Mock
    private AccountRepository accountRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AccountService accountService;

    @Test
    void createsAccountWithNormalizedEmailAndEncodedPassword() {
        AccountSignupRequest request = new AccountSignupRequest();
        request.setFullName(" Azeez ");
        request.setEmail(" Azeez@Example.com ");
        request.setPassword("secure-password");
        when(accountRepository.existsByEmail("azeez@example.com")).thenReturn(false);
        when(passwordEncoder.encode("secure-password")).thenReturn("bcrypt-hash");
        when(accountRepository.saveAndFlush(any(Account.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Account saved = accountService.createAccount(request);

        assertEquals("Azeez", saved.getFullName());
        assertEquals("azeez@example.com", saved.getEmail());
        assertEquals("bcrypt-hash", saved.getPasswordHash());
        assertNotEquals(request.getPassword(), saved.getPasswordHash());
        verify(accountRepository).saveAndFlush(any(Account.class));
    }

    @Test
    void loginChecksPasswordAgainstStoredHash() {
        AccountLoginRequest request = new AccountLoginRequest();
        request.setEmail("AZEEZ@example.com");
        request.setPassword("secure-password");
        Account account = new Account("Azeez", "azeez@example.com", "bcrypt-hash");
        when(accountRepository.findByEmail("azeez@example.com")).thenReturn(Optional.of(account));
        when(passwordEncoder.matches("secure-password", "bcrypt-hash")).thenReturn(true);

        assertSame(account, accountService.login(request));
    }

    @Test
    void updatesProfileAfterVerifyingCurrentPassword() {
        Account account = new Account("Azeez", "azeez@example.com", "bcrypt-hash");
        AccountUpdateRequest request = new AccountUpdateRequest();
        request.setFullName("Azeez Recruiter");
        request.setEmail("new@example.com");
        request.setCurrentPassword("secure-password");
        when(accountRepository.findById(7L)).thenReturn(Optional.of(account));
        when(passwordEncoder.matches("secure-password", "bcrypt-hash")).thenReturn(true);
        when(accountRepository.existsByEmailAndIdNot("new@example.com", 7L)).thenReturn(false);
        when(accountRepository.saveAndFlush(account)).thenReturn(account);

        Account updated = accountService.updateAccount(7L, request);

        assertEquals("Azeez Recruiter", updated.getFullName());
        assertEquals("new@example.com", updated.getEmail());
        verify(accountRepository).saveAndFlush(account);
    }

    @Test
    void rejectsProfileUpdateWhenCurrentPasswordDoesNotMatch() {
        Account account = new Account("Azeez", "azeez@example.com", "bcrypt-hash");
        AccountUpdateRequest request = new AccountUpdateRequest();
        request.setFullName("New Name");
        request.setEmail("new@example.com");
        request.setCurrentPassword("wrong-password");
        when(accountRepository.findById(7L)).thenReturn(Optional.of(account));
        when(passwordEncoder.matches("wrong-password", "bcrypt-hash")).thenReturn(false);

        assertThrows(
                com.gamage.booking.exception.InvalidCredentialsException.class,
                () -> accountService.updateAccount(7L, request)
        );
        verify(accountRepository, never()).saveAndFlush(any(Account.class));
    }
}
