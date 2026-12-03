package com.sample.testing.service;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.exceptions.NoStockFoundException;
import com.sample.testing.repo.StocksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StocksServiceImpl implements StocksService {
    @Autowired
    private StocksRepository stocksRepository;

    @Override
    public List<Stock> getStocks() {
        return stocksRepository.findAll();
    }

    @Override
    public List<Stock> getStocksByCompany(String company) {
        return stocksRepository.findByCompanyName(company);
    }

    @Override
    public Stock save(Stock stock) {
        return stocksRepository.save(stock);
    }

//    @Override
//    public Stock setStockById(Long id,String action) throws NoStockFoundException {
//        Stock upStock = stocksRepository.findById(id).orElseThrow(()-> new NoStockFoundException("No Stock found with ID"));
//        upStock.setStatus(Status.valueOf(action));
//        return stocksRepository.save(upStock);
//    }
    //    @Override
//    public List<Stock> getStocksByStatus(Status status) {
//        return stocksRepository.findByStatus(status);
//    }
}
