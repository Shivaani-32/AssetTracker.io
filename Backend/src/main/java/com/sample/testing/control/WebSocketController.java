package com.sample.testing.control;

import com.sample.testing.entities.Stock;
import com.sample.testing.helpers.LiveApiCall;
import com.sample.testing.service.StocksService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;

@Component
public class WebSocketController extends TextWebSocketHandler {

    @Autowired
    private StocksService stocksService;

    private Set<String> companies = new CopyOnWriteArraySet<>(Arrays.asList());

    public void setCompanies(String name) {
        this.companies.add(name);
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        try {
            // Now you can use stocksService
            List<Stock> myStocks = stocksService.getStocks();
            for (Stock stock : myStocks) {
                companies.add(stock.getCompanyName());
            }

            while(true) {
                LiveApiCall liveApiCall = new LiveApiCall();
                TextMessage msg = new TextMessage(liveApiCall.fetchData(companies).toString());
                session.sendMessage(msg);
                Thread.sleep(5000);
            }
        }
        catch (Exception e) {
//            System.out.println(e);
        }
    }
}
