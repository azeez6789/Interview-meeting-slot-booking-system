package com.gamage.booking.dto;

import com.gamage.booking.entity.BookingType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;

public class BookingRequest {
    @NotBlank(message = "Booking title is required.")
    @Size(max = 255, message = "Booking title must not exceed 255 characters.")
    private String title;

    @NotNull(message = "Booking type is required.")
    private BookingType type;

    @NotNull(message = "Booking date is required.")
    private LocalDate bookingDate;

    @NotNull(message = "Start time is required.")
    private LocalTime startTime;

    @NotNull(message = "End time is required.")
    private LocalTime endTime;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public BookingType getType() { return type; }
    public void setType(BookingType type) { this.type = type; }
    public LocalDate getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDate bookingDate) { this.bookingDate = bookingDate; }
    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }
    public LocalTime getEndTime() { return endTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }
}