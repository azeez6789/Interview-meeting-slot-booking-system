package com.gamage.booking.repository;

import com.gamage.booking.entity.ScheduleLock;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface ScheduleLockRepository extends JpaRepository<ScheduleLock, Integer> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM ScheduleLock s WHERE s.id = 1")
    Optional<ScheduleLock> lockSchedule();
}
