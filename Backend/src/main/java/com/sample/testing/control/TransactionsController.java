package com.sample.testing.control;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import com.sample.testing.service.StocksService;
import com.sample.testing.service.TransactionsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin
@RequestMapping("/api/transactions")
public class TransactionsController {

    @Autowired
    private TransactionsService transactionsService;

    @GetMapping()
    public @ResponseBody List<Transaction> getAllTransactions() {
        return transactionsService.getTransactions();
    }

}
