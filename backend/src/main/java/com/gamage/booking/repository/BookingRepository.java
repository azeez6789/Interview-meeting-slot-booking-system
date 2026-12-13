package com.gamage.booking.repository;

import com.gamage.booking.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByBookingDateOrderByStartTimeAsc(LocalDate bookingDate);

    List<Booking> findAllByOrderByBookingDateAscStartTimeAsc();

    @Query("""
            SELECT COUNT(b) > 0
            FROM Booking b
            WHERE b.bookingDate = :date
              AND :start < b.endTime
              AND :end > b.startTime
            """)
    boolean hasOverlap(@Param("date") LocalDate date,
                       @Param("start") LocalTime start,
                       @Param("end") LocalTime end);

    @Query("""
            SELECT COUNT(b) > 0
            FROM Booking b
            WHERE b.bookingDate = :date
              AND b.id <> :bookingId
              AND :start < b.endTime
              AND :end > b.startTime
            """)
    boolean hasOverlapExcludingBooking(@Param("date") LocalDate date,
                                       @Param("start") LocalTime start,
                                       @Param("end") LocalTime end,
                                       @Param("bookingId") Long bookingId);
}