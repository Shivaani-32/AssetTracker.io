package com.sample.testing.service;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.exceptions.NoStockFoundException;

import java.util.List;

public interface StocksService {
    List<Stock> getStocks();
    List<Stock> getStocksByCompany(String company);
    Stock save(Stock stock);
}
