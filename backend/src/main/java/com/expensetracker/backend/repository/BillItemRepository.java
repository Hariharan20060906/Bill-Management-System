package com.expensetracker.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.expensetracker.backend.entity.BillItem;

public interface BillItemRepository extends JpaRepository<BillItem, Long> {
}
