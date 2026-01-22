package com.grocerry.product_services.model;

public class Variant {
    private String size;
    private double price;

    public Variant(String size, double price) {
        this.size = size;
        this.price = price;
    }

    public Variant() {
    }

    public String getSize() {
        return size;
    }

    public double getPrice() {
        return price;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
