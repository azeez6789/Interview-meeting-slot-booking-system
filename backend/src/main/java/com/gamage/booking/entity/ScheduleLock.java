package com.gamage.booking.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "schedule_locks")
public class ScheduleLock {
    @Id
    private Integer id;

    @Column(nullable = false)
    private String description;

    public ScheduleLock() {}

    public ScheduleLock(Integer id, String description) {
        this.id = id;
        this.description = description;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
