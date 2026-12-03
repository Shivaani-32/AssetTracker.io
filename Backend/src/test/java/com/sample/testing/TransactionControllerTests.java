package com.sample.testing;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Transaction;
import com.sample.testing.service.TransactionsService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ExtendWith(SpringExtension.class)
public class TransactionControllerTests {

    @Autowired
    private WebApplicationContext webApplicationContext;

    private MockMvc mockMvc;

    @MockBean
    private TransactionsService transactionsService;

    @BeforeEach
    public void setup() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    // Test for GET /api/transactions with transactions present
    @Test
    public void testGetAllTransactions_TransactionsPresent() throws Exception {
        Transaction transaction = new Transaction();
        transaction.setDate(LocalDateTime.now());
        transaction.setPrice(200f);
        transaction.setQuantity(100L);
        transaction.setStatus(Status.BOUGHT);

        Mockito.when(transactionsService.getTransactions()).thenReturn(List.of(transaction));

        mockMvc.perform(get("/api/transactions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].price").value(200f))
                .andExpect(jsonPath("$[0].quantity").value(100L))
                .andExpect(jsonPath("$[0].status").value(Status.BOUGHT.toString()));
    }

    // Test for GET /api/transactions with no transactions
    @Test
    public void testGetAllTransactions_NoTransactions() throws Exception {
        Mockito.when(transactionsService.getTransactions()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/transactions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isEmpty());
    }
}

