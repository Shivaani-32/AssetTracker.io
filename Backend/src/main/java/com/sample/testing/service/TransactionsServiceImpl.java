package com.sample.testing.service;

import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import com.sample.testing.repo.StocksRepository;
import com.sample.testing.repo.TransactionsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionsServiceImpl implements TransactionsService {
    @Autowired
    private TransactionsRepository transactionsRepository;
    public TransactionsServiceImpl(TransactionsRepository transactionsRepository) {this.transactionsRepository = transactionsRepository;}
    @Override
    public List<Transaction> getTransactions() {return transactionsRepository.findAll();}
    @Override
    public Transaction save(Transaction transaction){ return transactionsRepository.save(transaction);}

}
