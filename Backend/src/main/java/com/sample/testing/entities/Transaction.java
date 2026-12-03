package com.sample.testing.entities;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "transaction")
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private LocalDateTime Date;
    private Status status;
    private Long quantity;

    public Stock getStock() {
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
    }

    private Float Price;

    @ManyToOne
    private Stock stock;

    public Long getId() {
        return id;
    }

    public LocalDateTime getDate() {
        return Date;
    }

    public void setDate(LocalDateTime date) {
        Date = date;
    }

    @Override
    public String toString() {
        return "Transaction{" +
                "id=" + id +
                ", Date=" + Date +
                ", status=" + status +
                ", quantity=" + quantity +
                ", Price=" + Price +
                ", stock=" + stock +
                '}';
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public Float getPrice() {
        return Price;
    }

    public void setPrice(Float price) {
        Price = price;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public Transaction(LocalDateTime date, Status status, Long quantity, Float price, Stock stock) {
        Date = date;
        this.status = status;
        this.quantity = quantity;
        Price = price;
        this.stock = stock;
    }

    public Transaction() {
    }

    public Transaction(Long id, LocalDateTime date, Status status, Long quantity, Float price, Stock stock) {
        this.id = id;
        Date = date;
        this.status = status;
        this.quantity = quantity;
        Price = price;
        this.stock = stock;
    }
}
