package com.sample.testing.entities;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "stock")
public class Stock {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String companyName;
    private Long quantity;

    @Override
    public String toString() {
        return "Stock{" +
                "id=" + id +
                ", companyName='" + companyName + '\'' +
                ", quantity=" + quantity +
                '}';
    }

    public Long getId() {
        return id;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public Long getQuantity() {
        return quantity;
    }

    public Stock(String companyName, Long quantity) {
        this.companyName = companyName;
        this.quantity = quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public Stock(Long id, String companyName, Long quantity) {
        this.id = id;
        this.companyName = companyName;
        this.quantity = quantity;
    }

    public Stock() {
    }


}
