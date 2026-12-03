package com.sample.testing;

import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import com.sample.testing.repo.StocksRepository;
import com.sample.testing.service.StocksService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

@SpringBootTest
@ExtendWith(SpringExtension.class)
@ComponentScan(basePackages = "com.sample.testing")
public class StockServiceImplTests {

    @Autowired
    private StocksService stocksService;

    @MockBean
    private StocksRepository stocksRepository;

    @BeforeEach
    public void setup() {
        Stock stock1 = new Stock("TestCompany1", 100L);
        Stock stock2 = new Stock("TestCompany2", 100L);
        Stock stock3 = new Stock("TestCompany3", 100L);
        Mockito.when(stocksRepository.findByCompanyName("TestCompany1")).thenReturn(List.of(stock1));
        Mockito.when(stocksRepository.findAll()).thenReturn(List.of(stock1,stock2,stock3));
        Mockito.when(stocksRepository.save(Mockito.any(Stock.class))).thenAnswer(invocation -> invocation.getArgument(0));
    }

    @Test
    public void testGetStocks() {
        List<Stock> stocks = stocksService.getStocks();
        assertEquals(3, stocks.size());
        assertEquals("TestCompany1", stocks.get(0).getCompanyName());
        assertEquals("TestCompany2", stocks.get(1).getCompanyName());
        assertEquals("TestCompany3", stocks.get(2).getCompanyName());
    }

    @Test
    public void testGetStocksByCompany() {
        List<Stock> stocks = stocksService.getStocksByCompany("TestCompany1");
        assertEquals(1, stocks.size());
        assertEquals("TestCompany1", stocks.get(0).getCompanyName());
    }

    @Test
    public void testSaveStock() {
        Stock stock = new Stock("TestCompany", 100L);
        Stock savedStock = stocksService.save(stock);
        assertEquals(stock.getCompanyName(), savedStock.getCompanyName());
        assertEquals(stock.getQuantity(), savedStock.getQuantity());
    }

}
