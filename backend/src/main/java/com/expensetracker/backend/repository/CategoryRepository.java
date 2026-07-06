package com.expensetracker.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.expensetracker.backend.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}