package com.sample.testing.service;

import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import org.springframework.stereotype.Service;

import java.util.List;

public interface TransactionsService {
    List<Transaction> getTransactions();
    Transaction save(Transaction transaction);
}
