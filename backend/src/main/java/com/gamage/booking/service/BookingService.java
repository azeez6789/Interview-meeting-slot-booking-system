package com.gamage.booking.service;

import com.gamage.booking.dto.BookingRequest;
import com.gamage.booking.entity.Booking;
import com.gamage.booking.exception.BookingConflictException;
import com.gamage.booking.repository.BookingRepository;
import com.gamage.booking.repository.ScheduleLockRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final ScheduleLockRepository scheduleLockRepository;

    public BookingService(BookingRepository bookingRepository,
                          ScheduleLockRepository scheduleLockRepository) {
        this.bookingRepository = bookingRepository;
        this.scheduleLockRepository = scheduleLockRepository;
    }

    @Transactional(readOnly = true)
    public List<Booking> getBookings(LocalDate date) {
        if (date == null) {
            throw new IllegalArgumentException("Booking date is required.");
        }
        return bookingRepository.findByBookingDateOrderByStartTimeAsc(date);
    }

    @Transactional
    public Booking createBooking(BookingRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Booking details are required.");
        }
        if (request.getTitle() == null || request.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Booking title is required.");
        }
        if (request.getType() == null) {
            throw new IllegalArgumentException("Booking type is required.");
        }
        if (request.getBookingDate() == null) {
            throw new IllegalArgumentException("Booking date is required.");
        }
        if (request.getStartTime() == null) {
            throw new IllegalArgumentException("Start time is required.");
        }
        if (request.getEndTime() == null) {
            throw new IllegalArgumentException("End time is required.");
        }
        if (!request.getEndTime().isAfter(request.getStartTime())) {
            throw new IllegalArgumentException("End time must be later than start time.");
        }

        scheduleLockRepository.lockSchedule()
                .orElseThrow(() -> new IllegalStateException(
                        "Schedule lock is not initialized."));

        if (bookingRepository.hasOverlap(
                request.getBookingDate(),
                request.getStartTime(),
                request.getEndTime())) {
            throw new BookingConflictException("This time slot is already booked.");
        }

        Booking booking = new Booking(
                request.getTitle().trim(),
                request.getType(),
                request.getBookingDate(),
                request.getStartTime(),
                request.getEndTime()
        );
        return bookingRepository.save(booking);
    }
}