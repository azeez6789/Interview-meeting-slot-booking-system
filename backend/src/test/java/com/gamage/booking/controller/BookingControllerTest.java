package com.gamage.booking.controller;

import com.gamage.booking.dto.BookingRequest;
import com.gamage.booking.entity.Booking;
import com.gamage.booking.entity.BookingType;
import com.gamage.booking.exception.GlobalExceptionHandler;
import com.gamage.booking.service.BookingService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(BookingController.class)
@Import(GlobalExceptionHandler.class)
class BookingControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private BookingService bookingService;

    @Test
    void returnsDailyBookingsSortedByRepository() throws Exception {
        Booking booking = new Booking("Technical Interview", BookingType.INTERVIEW,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 0), LocalTime.of(10, 30));
        booking.setId(1L);
        when(bookingService.getBookings(LocalDate.of(2026, 12, 9))).thenReturn(List.of(booking));

        mockMvc.perform(get("/api/bookings").param("date", "2026-12-09"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Technical Interview"))
                .andExpect(jsonPath("$[0].startTime").value("10:00:00"));
    }

    @Test
    void returnsAllBookingsWhenDateIsOmitted() throws Exception {
        Booking booking = new Booking("Team Meeting", BookingType.MEETING,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 0), LocalTime.of(10, 30));
        booking.setId(3L);
        when(bookingService.getBookings(null)).thenReturn(List.of(booking));

        mockMvc.perform(get("/api/bookings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(3))
                .andExpect(jsonPath("$[0].type").value("MEETING"));
    }

    @Test
    void createsBookingWithCreatedStatus() throws Exception {
        Booking booking = new Booking("Team Meeting", BookingType.MEETING,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 30), LocalTime.of(11, 0));
        booking.setId(2L);
        when(bookingService.createBooking(any(BookingRequest.class))).thenReturn(booking);

        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "Team Meeting",
                                  "type": "MEETING",
                                  "bookingDate": "2026-12-09",
                                  "startTime": "10:30",
                                  "endTime": "11:00"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(2))
                .andExpect(jsonPath("$.type").value("MEETING"));
    }

    @Test
    void updatesBooking() throws Exception {
        Booking booking = new Booking("Updated Meeting", BookingType.MEETING,
                LocalDate.of(2026, 12, 9), LocalTime.of(10, 30), LocalTime.of(11, 0));
        booking.setId(2L);
        when(bookingService.updateBooking(any(), any(BookingRequest.class))).thenReturn(booking);

        mockMvc.perform(put("/api/bookings/2")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "Updated Meeting",
                                  "type": "MEETING",
                                  "bookingDate": "2026-12-09",
                                  "startTime": "10:30",
                                  "endTime": "11:00"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Updated Meeting"));
    }

    @Test
    void deletesBooking() throws Exception {
        mockMvc.perform(delete("/api/bookings/2"))
                .andExpect(status().isNoContent());
    }

    @Test
    void rejectsMissingRequiredFields() throws Exception {
        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"title":"","type":"INTERVIEW","bookingDate":"2026-12-09",
                                 "startTime":"10:00","endTime":"10:30"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").exists());
    }
}