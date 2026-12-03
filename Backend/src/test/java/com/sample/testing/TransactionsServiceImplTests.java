package com.sample.testing;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import com.sample.testing.repo.TransactionsRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.junit.jupiter.api.extension.ExtendWith;

import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.sample.testing.service.TransactionsServiceImpl;


@SpringBootTest
@ExtendWith(SpringExtension.class)
public class TransactionsServiceImplTests {

    @Autowired
    private TransactionsServiceImpl transactionsService;

    @MockBean
    private TransactionsRepository transactionsRepository;

    @BeforeEach
    public void setup() {
        Stock stock = new Stock("TestCompany", 100L);
        Transaction transaction1 = new Transaction(LocalDateTime.now(), Status.BOUGHT, 10L, 100.0f, stock);
        Transaction transaction2 = new Transaction(LocalDateTime.now(), Status.SOLD, 5L, 50.0f, stock);

        Mockito.when(transactionsRepository.findAll()).thenReturn(List.of(transaction1, transaction2));
        Mockito.when(transactionsRepository.save(Mockito.any(Transaction.class))).thenAnswer(invocation -> invocation.getArgument(0));
    }

    @Test
    public void testGetTransactions() {
        List<Transaction> transactions = transactionsService.getTransactions();
        assertEquals(2, transactions.size());
        assertEquals(Status.BOUGHT, transactions.get(0).getStatus());
        assertEquals(Status.SOLD, transactions.get(1).getStatus());
    }

    @Test
    public void testSaveTransaction() {
        Stock stock = new Stock("TestCompany", 100L);
        Transaction transaction = new Transaction(LocalDateTime.now(), Status.BOUGHT, 10L, 100.0f, stock);
        Transaction savedTransaction = transactionsService.save(transaction);

        assertEquals(transaction.getDate(), savedTransaction.getDate());
        assertEquals(transaction.getStatus(), savedTransaction.getStatus());
        assertEquals(transaction.getQuantity(), savedTransaction.getQuantity());
        assertEquals(transaction.getPrice(), savedTransaction.getPrice());
        assertEquals(transaction.getStock(), savedTransaction.getStock());
    }
}
