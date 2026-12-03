package com.sample.testing;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import com.sample.testing.helpers.LiveApiCall;
import com.sample.testing.service.StocksService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

import java.time.LocalDateTime;

@SpringBootApplication
public class TestingApplication {

	public static void main(String[] args) {
		ApplicationContext context =  SpringApplication.run(TestingApplication.class, args);
	}

}
