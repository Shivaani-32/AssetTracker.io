package com.sample.testing;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import com.sample.testing.service.StocksService;
import com.sample.testing.service.TransactionsService;
import com.sample.testing.control.WebSocketController;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ExtendWith(SpringExtension.class)
public class StockControllerTests {

    @Autowired
    private WebApplicationContext webApplicationContext;

    private MockMvc mockMvc;

    @MockBean
    private StocksService stocksService;

    @MockBean
    private TransactionsService transactionsService;

    @MockBean
    private WebSocketController webSocketController;

    @BeforeEach
    public void setup() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    // Test for GET /api/stocks
    @Test
    public void testGetAllStocks() throws Exception {
        Stock stock = new Stock(1L, "Airtel", 100L);
        Mockito.when(stocksService.getStocks()).thenReturn(List.of(stock));

        mockMvc.perform(get("/api/stocks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].companyName").value("Airtel"))
                .andExpect(jsonPath("$[0].quantity").value(100L));
    }

    // Test for POST /api/stocks/update
    @Test
    public void testUpdateWishList() throws Exception {
        mockMvc.perform(post("/api/stocks/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Airtel\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Successfully updated"));

        verify(webSocketController, times(1)).setCompanies("Airtel");
    }

    // Test for POST /api/stocks/buy with valid input (new stock)
    @Test
    public void testBuyStock_NewStock() throws Exception {
        Mockito.when(stocksService.getStocksByCompany("Airtel")).thenReturn(Collections.emptyList());

        mockMvc.perform(post("/api/stocks/buy")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"company\":\"Airtel\",\"price\":200,\"quantity\":100}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Stock Bought Successfully"));

        ArgumentCaptor<Stock> stockCaptor = ArgumentCaptor.forClass(Stock.class);
        verify(stocksService, times(1)).save(stockCaptor.capture());
        assertEquals("Airtel", stockCaptor.getValue().getCompanyName());
        assertEquals(100L, stockCaptor.getValue().getQuantity());

        ArgumentCaptor<Transaction> transactionCaptor = ArgumentCaptor.forClass(Transaction.class);
        verify(transactionsService, times(1)).save(transactionCaptor.capture());
        assertEquals(200f, transactionCaptor.getValue().getPrice());
        assertEquals(100L, transactionCaptor.getValue().getQuantity());
        assertEquals("Airtel", transactionCaptor.getValue().getStock().getCompanyName());
    }

    // Test for POST /api/stocks/buy with valid input (existing stock)
    @Test
    public void testBuyStock_ExistingStock() throws Exception {
        Stock existingStock = new Stock(1L, "Airtel", 100L);
        Mockito.when(stocksService.getStocksByCompany("Airtel")).thenReturn(List.of(existingStock));

        mockMvc.perform(post("/api/stocks/buy")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"company\":\"Airtel\",\"price\":200,\"quantity\":50}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Stock Bought Successfully"));

        ArgumentCaptor<Stock> stockCaptor = ArgumentCaptor.forClass(Stock.class);
        verify(stocksService, times(1)).save(stockCaptor.capture());
        assertEquals("Airtel", stockCaptor.getValue().getCompanyName());
        assertEquals(150L, stockCaptor.getValue().getQuantity());

        ArgumentCaptor<Transaction> transactionCaptor = ArgumentCaptor.forClass(Transaction.class);
        verify(transactionsService, times(1)).save(transactionCaptor.capture());
        assertEquals(200f, transactionCaptor.getValue().getPrice());
        assertEquals(50L, transactionCaptor.getValue().getQuantity());
        assertEquals("Airtel", transactionCaptor.getValue().getStock().getCompanyName());
    }

    // Test for POST /api/stocks/buy with invalid quantity
    @Test
    public void testBuyStock_InvalidQuantity() throws Exception {
        mockMvc.perform(post("/api/stocks/buy")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"company\":\"Airtel\",\"price\":200,\"quantity\":0}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Invalid quantity"));
    }

    // Test for POST /api/stocks/sell with valid input
    @Test
    public void testSellStock_Valid() throws Exception {
        Stock existingStock = new Stock(1L, "Airtel", 100L);
        Mockito.when(stocksService.getStocksByCompany("Airtel")).thenReturn(List.of(existingStock));

        mockMvc.perform(post("/api/stocks/sell")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"company\":\"Airtel\",\"price\":200,\"quantity\":50}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Stock Sold Successfully"));

        ArgumentCaptor<Stock> stockCaptor = ArgumentCaptor.forClass(Stock.class);
        verify(stocksService, times(1)).save(stockCaptor.capture());
        assertEquals(50L, stockCaptor.getValue().getQuantity());

        ArgumentCaptor<Transaction> transactionCaptor = ArgumentCaptor.forClass(Transaction.class);
        verify(transactionsService, times(1)).save(transactionCaptor.capture());
        assertEquals(200f, transactionCaptor.getValue().getPrice());
        assertEquals(50L, transactionCaptor.getValue().getQuantity());
        assertEquals(Status.SOLD, transactionCaptor.getValue().getStatus());
    }

    // Test for POST /api/stocks/sell with invalid quantity
    @Test
    public void testSellStock_InvalidQuantity() throws Exception {
        mockMvc.perform(post("/api/stocks/sell")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"company\":\"Airtel\",\"price\":200,\"quantity\":0}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Invalid quantity"));
    }

    // Test for POST /api/stocks/sell with insufficient stock quantity
    @Test
    public void testSellStock_InsufficientQuantity() throws Exception {
        Stock existingStock = new Stock(1L, "Airtel", 100L);
        Mockito.when(stocksService.getStocksByCompany("Airtel")).thenReturn(List.of(existingStock));

        mockMvc.perform(post("/api/stocks/sell")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"company\":\"Airtel\",\"price\":200,\"quantity\":150}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("No Sufficient Stocks"));
    }
}
