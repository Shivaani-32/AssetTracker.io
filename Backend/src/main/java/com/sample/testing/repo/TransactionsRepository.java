package com.sample.testing.repo;

import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionsRepository extends JpaRepository<Transaction, Long> {
}
