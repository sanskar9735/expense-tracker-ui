package com.expensetracker.controller;

import com.expensetracker.model.Expense;
import com.expensetracker.repository.ExpenseRepository;
import com.expensetracker.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseRepository expenseRepository;

    @GetMapping
    public ResponseEntity<List<Expense>> getAllExpenses(@AuthenticationPrincipal User user) {
        // Only return expenses for the logged-in user
        // If MANAGER/ADMIN, we might return all in the tenant.
        // For simplicity, returning just user's expenses right now or all if admin.
        if (user.getRole().name().equals("ADMIN") || user.getRole().name().equals("MANAGER")) {
            return ResponseEntity.ok(expenseRepository.findAll());
        }
        return ResponseEntity.ok(expenseRepository.findByUserId(user.getId()));
    }

    @PostMapping
    public ResponseEntity<Expense> createExpense(@RequestBody Expense expense, @AuthenticationPrincipal User user) {
        expense.setUser(user);
        return ResponseEntity.ok(expenseRepository.save(expense));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {
        expenseRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
