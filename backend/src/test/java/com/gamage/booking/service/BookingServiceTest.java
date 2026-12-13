package com.gamage.booking.service;

import com.gamage.booking.dto.BookingRequest;
import com.gamage.booking.entity.Booking;
import com.gamage.booking.entity.BookingType;
import com.gamage.booking.entity.ScheduleLock;
import com.gamage.booking.exception.BookingConflictException;
import com.gamage.booking.repository.BookingRepository;
import com.gamage.booking.repository.ScheduleLockRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class BookingServiceTest {
    private BookingRepository bookingRepository;
    private ScheduleLockRepository scheduleLockRepository;
    private BookingService service;

    @BeforeEach
    void setUp() {
        bookingRepository = mock(BookingRepository.class);
        scheduleLockRepository = mock(ScheduleLockRepository.class);
        service = new BookingService(bookingRepository, scheduleLockRepository);
        when(scheduleLockRepository.lockSchedule())
                .thenReturn(Optional.of(new ScheduleLock(1, "Global booking lock")));
    }

    @Test
    void createsBackToBackBooking() {
        BookingRequest request = validRequest();
        request.setStartTime(LocalTime.of(10, 30));
        request.setEndTime(LocalTime.of(11, 0));
        when(bookingRepository.hasOverlap(any(), any(), any())).thenReturn(false);
        when(bookingRepository.save(any(Booking.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Booking result = service.createBooking(request);

        assertEquals("Technical Interview", result.getTitle());
        assertEquals(BookingType.INTERVIEW, result.getType());
        verify(bookingRepository).save(any(Booking.class));
    }

    @Test
    void rejectsOverlappingBooking() {
        BookingRequest request = validRequest();
        request.setStartTime(LocalTime.of(10, 15));
        request.setEndTime(LocalTime.of(10, 45));
        when(bookingRepository.hasOverlap(any(), any(), any())).thenReturn(true);

        BookingConflictException error = assertThrows(
                BookingConflictException.class,
                () -> service.createBooking(request));

        assertEquals("This time slot is already booked.", error.getMessage());
        verify(bookingRepository, never()).save(any());
    }

    @Test
    void rejectsEndBeforeStart() {
        BookingRequest request = validRequest();
        request.setStartTime(LocalTime.of(11, 0));
        request.setEndTime(LocalTime.of(10, 0));

        IllegalArgumentException error = assertThrows(
                IllegalArgumentException.class,
                () -> service.createBooking(request));

        assertEquals("End time must be later than start time.", error.getMessage());
        verify(scheduleLockRepository, never()).lockSchedule();
    }

    @Test
    void updatesBookingWithoutConflictingWithItself() {
        Booking existing = new Booking("Old title", BookingType.MEETING,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 0), LocalTime.of(10, 30));
        existing.setId(5L);
        when(bookingRepository.findById(5L)).thenReturn(Optional.of(existing));
        when(bookingRepository.hasOverlapExcludingBooking(any(), any(), any(), eq(5L)))
                .thenReturn(false);
        when(bookingRepository.save(any(Booking.class))).thenAnswer(invocation -> invocation.getArgument(0));
        BookingRequest request = validRequest();

        Booking result = service.updateBooking(5L, request);

        assertEquals("Technical Interview", result.getTitle());
        assertEquals(BookingType.INTERVIEW, result.getType());
        assertEquals(request.getBookingDate(), result.getBookingDate());
        verify(bookingRepository).hasOverlapExcludingBooking(
                request.getBookingDate(), request.getStartTime(), request.getEndTime(), 5L);
    }

    @Test
    void rejectsUpdateWhenItOverlapsAnotherBooking() {
        Booking existing = new Booking("Existing", BookingType.MEETING,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 0), LocalTime.of(10, 30));
        existing.setId(5L);
        when(bookingRepository.findById(5L)).thenReturn(Optional.of(existing));
        when(bookingRepository.hasOverlapExcludingBooking(any(), any(), any(), eq(5L)))
                .thenReturn(true);

        assertThrows(BookingConflictException.class, () -> service.updateBooking(5L, validRequest()));
        verify(bookingRepository, never()).save(any());
    }

    @Test
    void deletesExistingBooking() {
        Booking existing = new Booking("Existing", BookingType.MEETING,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 0), LocalTime.of(10, 30));
        when(bookingRepository.findById(5L)).thenReturn(Optional.of(existing));

        service.deleteBooking(5L);

        verify(bookingRepository).delete(existing);
    }

    private BookingRequest validRequest() {
        BookingRequest request = new BookingRequest();
        request.setTitle("Technical Interview");
        request.setType(BookingType.INTERVIEW);
        request.setBookingDate(LocalDate.of(2026, 12, 9));
        request.setStartTime(LocalTime.of(10, 0));
        request.setEndTime(LocalTime.of(10, 30));
        return request;
    }
}