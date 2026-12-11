package com.gamage.booking.dto;

import com.gamage.booking.entity.Booking;
import com.gamage.booking.entity.BookingType;

import java.time.LocalDate;
import java.time.LocalTime;

public record BookingResponse(
        Long id,
        String title,
        BookingType type,
        LocalDate bookingDate,
        LocalTime startTime,
        LocalTime endTime
) {
    public static BookingResponse from(Booking booking) {
        return new BookingResponse(
                booking.getId(),
                booking.getTitle(),
                booking.getType(),
                booking.getBookingDate(),
                booking.getStartTime(),
                booking.getEndTime()
        );
    }
}