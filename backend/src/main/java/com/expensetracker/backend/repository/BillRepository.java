package com.expensetracker.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.expensetracker.backend.entity.Bill;

public interface BillRepository extends JpaRepository<Bill, Long> {
}