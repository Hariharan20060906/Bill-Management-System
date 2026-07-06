package com.expensetracker.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.expensetracker.backend.entity.BillItem;
import com.expensetracker.backend.repository.BillItemRepository;

@RestController
@RequestMapping("/api/items")
@CrossOrigin("*")
public class BillItemController {

    private final BillItemRepository billItemRepository;

    public BillItemController(BillItemRepository billItemRepository) {
        this.billItemRepository = billItemRepository;
    }

    @GetMapping
    public List<BillItem> getAllItems() {
        return billItemRepository.findAll();
    }

    @PostMapping
    public BillItem createItem(@RequestBody BillItem item) {
        return billItemRepository.save(item);
    }
}