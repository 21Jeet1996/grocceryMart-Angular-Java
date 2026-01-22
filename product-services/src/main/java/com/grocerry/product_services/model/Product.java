package com.grocerry.product_services.model;

import java.util.List;

public class Product {

    private int id;
    private String name;
    private double price;
    private double originalPrice;
    private String unit;
    private String brand;
    private String quality;   // optional field
    private List<Variant> variants;
    private String img;
    private int searchCount;
    private boolean inStock;
    private List<Feedback> feedbacks;

    public Product() {
    }

    public Product(int id, String name, double price, double originalPrice, String unit, String brand, String quality, List<Variant> variants, String img, int searchCount, boolean inStock, List<Feedback> feedbacks) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.originalPrice = originalPrice;
        this.unit = unit;
        this.brand = brand;
        this.quality = quality;
        this.variants = variants;
        this.img = img;
        this.searchCount = searchCount;
        this.inStock = inStock;
        this.feedbacks = feedbacks;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public double getOriginalPrice() {
        return originalPrice;
    }

    public String getUnit() {
        return unit;
    }

    public String getBrand() {
        return brand;
    }

    public String getQuality() {
        return quality;
    }

    public List<Variant> getVariants() {
        return variants;
    }

    public String getImg() {
        return img;
    }

    public int getSearchCount() {
        return searchCount;
    }

    public boolean isInStock() {
        return inStock;
    }

    public List<Feedback> getFeedbacks() {
        return feedbacks;
    }

    public void setImg(String img) {
        this.img = img;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public void setOriginalPrice(double originalPrice) {
        this.originalPrice = originalPrice;
    }

    public void setUnit(String unit) {
        this.unit = unit;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public void setQuality(String quality) {
        this.quality = quality;
    }

    public void setVariants(List<Variant> variants) {
        this.variants = variants;
    }

    public void setSearchCount(int searchCount) {
        this.searchCount = searchCount;
    }

    public void setInStock(boolean inStock) {
        this.inStock = inStock;
    }

    public void setFeedbacks(List<Feedback> feedbacks) {
        this.feedbacks = feedbacks;
    }
}

