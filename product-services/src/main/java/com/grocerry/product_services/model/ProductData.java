package com.grocerry.product_services.model;

import java.util.List;

public class ProductData {
    private List<Category> categories;

    public ProductData(List<Category> categories) {
        this.categories = categories;
    }

    public ProductData() {
    }

    public List<Category> getCategories() {
        return categories;
    }

    public void setCategories(List<Category> categories) {
        this.categories = categories;
    }
}
