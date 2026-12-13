package com.gamage.booking;

import com.gamage.booking.entity.ScheduleLock;
import com.gamage.booking.repository.BookingRepository;
import com.gamage.booking.repository.ScheduleLockRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        properties = {
                "spring.datasource.url=jdbc:h2:mem:booking-flow;MODE=PostgreSQL;DB_CLOSE_DELAY=-1",
                "spring.datasource.driver-class-name=org.h2.Driver",
                "spring.datasource.username=sa",
                "spring.datasource.password=",
                "spring.jpa.hibernate.ddl-auto=create-drop",
                "spring.sql.init.mode=never",
                "spring.jpa.defer-datasource-initialization=false"
        }
)
@AutoConfigureMockMvc
class BookingFlowIntegrationTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ScheduleLockRepository scheduleLockRepository;

    @BeforeEach
    void resetSchedule() {
        bookingRepository.deleteAll();
        if (!scheduleLockRepository.existsById(1)) {
            scheduleLockRepository.save(new ScheduleLock(1, "Global booking lock"));
        }
    }

    @Test
    void createsSuccessfulBooking() throws Exception {
        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(booking("10:00", "10:30")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("Technical Interview"))
                .andExpect(jsonPath("$.type").value("INTERVIEW"));
    }

    @Test
    void rejectsOverlappingBooking() throws Exception {
        postBooking("10:00", "10:30").andExpect(status().isCreated());

        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(booking("10:15", "10:45")))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("This time slot is already booked."));
    }

    @Test
    void updatesBookingWithoutConflictingWithItsOwnSlot() throws Exception {
        postBooking("10:00", "10:30").andExpect(status().isCreated());
        Long bookingId = bookingRepository.findAll().get(0).getId();

        mockMvc.perform(put("/api/bookings/{id}", bookingId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "Updated Interview",
                                  "type": "INTERVIEW",
                                  "bookingDate": "2026-12-14",
                                  "startTime": "10:00",
                                  "endTime": "10:30"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Updated Interview"));
    }

    @Test
    void acceptsBackToBackBooking() throws Exception {
        postBooking("10:00", "10:30").andExpect(status().isCreated());

        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(booking("10:30", "11:00")))
                .andExpect(status().isCreated());
    }

    @Test
    void rejectsEndTimeBeforeStartTime() throws Exception {
        mockMvc.perform(post("/api/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(booking("11:00", "10:00")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(
                        "End time must be later than start time."));
    }

    @Test
    void returnsBookingsInStartTimeOrder() throws Exception {
        postBooking("11:00", "11:30").andExpect(status().isCreated());
        postBooking("09:00", "09:30").andExpect(status().isCreated());

        mockMvc.perform(get("/api/bookings").param("date", "2026-12-14"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].startTime").value("09:00:00"))
                .andExpect(jsonPath("$[1].startTime").value("11:00:00"));
    }

    private org.springframework.test.web.servlet.ResultActions postBooking(
            String startTime, String endTime) throws Exception {
        return mockMvc.perform(post("/api/bookings")
                .contentType(MediaType.APPLICATION_JSON)
                .content(booking(startTime, endTime)));
    }

    private String booking(String startTime, String endTime) {
        return """
                {
                  "title": "Technical Interview",
                  "type": "INTERVIEW",
                  "bookingDate": "2026-12-14",
                  "startTime": "%s",
                  "endTime": "%s"
                }
                """.formatted(startTime, endTime);
    }
}
