package com.sample.testing.control;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.entities.Transaction;
import com.sample.testing.exceptions.NoStockFoundException;
import com.sample.testing.service.StocksService;
import com.sample.testing.service.TransactionsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin
@RequestMapping("/api/stocks")
public class StocksController {
    @Autowired
    private StocksService stocksService;
    @Autowired
    private TransactionsService transactionsService;

    @Autowired
    private WebSocketController webSocketController;

    @GetMapping()
    public @ResponseBody List<Stock> getAllStocks() {
        return stocksService.getStocks();
    }

    @PostMapping("update")
    public @ResponseBody Map<String,String> updateWishList(@RequestBody Map<String,String> request) {

        Map<String, String> res =  new HashMap<>();
        webSocketController.setCompanies(request.get("name"));
        res.put("message", "Successfully updated");
        return res;
    }
    @PostMapping("/buy")
    public @ResponseBody Map<String,String> buyStock(@RequestBody Map<String,String> request) {
        /* Sample Request Body
        {
            "company":"Airtel",
            "price":200,
            "quantity":100
        }
         */
        Map<String, String> res =  new HashMap<>();
        if(Long.valueOf(request.get("quantity")) <= 0)
        {
            res.put("message", "Invalid quantity");
            return res;
        }
        List<Stock>  stockArray = stocksService.getStocksByCompany(request.get("company"));
        Stock stock;
        if(stockArray.isEmpty())
        {
            stock = new Stock();
            stock.setCompanyName(request.get("company"));
            stock.setQuantity(Long.valueOf(request.get("quantity")));
            stocksService.save(stock);
        }
        else
        {
            stock = stockArray.get(0);
            stock.setQuantity(stock.getQuantity()+Long.parseLong(request.get("quantity")));
            stocksService.save(stock);
        }
        Transaction transaction = new Transaction();
        transaction.setDate(LocalDateTime.now());
        transaction.setPrice(Float.valueOf(request.get("price")));
        transaction.setStatus(Status.BOUGHT);
        transaction.setQuantity(Long.valueOf(request.get("quantity")));
        transaction.setStock(stock);
        transactionsService.save(transaction);
        webSocketController.setCompanies(request.get("company"));

        res.put("message", "Stock Bought Successfully");
        return res;
    }
    @PostMapping("/sell")
    public @ResponseBody Map<String,String> sellStock(@RequestBody Map<String,String> request) {
        /* Sample Request body
        {
            "company":"Airtel",
            "price":200,
            "quantity":100
        }
         */
        Map<String, String> res =  new HashMap<>();
        List<Stock>  stockArray = stocksService.getStocksByCompany(request.get("company"));

        if(Long.valueOf(request.get("quantity")) <= 0)
        {
            res.put("message", "Invalid quantity");
            return res;
        }
        Stock stock = stockArray.get(0);
        if(stock.getQuantity() < Long.parseLong(request.get("quantity")) )
        {
            res.put("message", "No Sufficient Stocks");
            return res;
        }

        stock.setQuantity(stock.getQuantity()-Long.parseLong(request.get("quantity")));
        stocksService.save(stock);


        Transaction transaction = new Transaction();
        transaction.setDate(LocalDateTime.now());
        transaction.setPrice(Float.valueOf(request.get("price")));
        transaction.setStatus(Status.SOLD);
        transaction.setQuantity(Long.valueOf(request.get("quantity")));
        transaction.setStock(stock);
        transactionsService.save(transaction);


        res.put("message", "Stock Sold Successfully");
        return res;
    }

}
