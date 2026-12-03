package com.sample.testing.repo;

import com.sample.testing.entities.Status;
import com.sample.testing.entities.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StocksRepository extends JpaRepository<Stock, Long> {
    List<Stock> findByCompanyName(String companyName);
}
