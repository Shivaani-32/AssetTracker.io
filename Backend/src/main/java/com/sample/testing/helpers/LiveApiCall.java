package com.sample.testing.helpers;

import org.springframework.web.client.RestTemplate;

import java.util.*;

public class LiveApiCall {
    private String getUrl(String company){
        return "https://finnhub.io/api/v1/quote?symbol="+company+"&token=cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg";
    }
    public Map<String,String> fetchData(Set<String> companies)
    {
        Map<String,String> res = new HashMap<>();
        for(String company : companies)
        {
            RestTemplate restTemplate = new RestTemplate();
            res.put(company,restTemplate.getForObject(getUrl(company), String.class));
        }
        return res;
    }
}
