package com.grocerry.product_services.service;

import com.grocerry.product_services.model.Category;
import reactor.core.publisher.Flux;

import java.io.IOException;

public interface ProductService {

    Flux<Category> getProducts() throws IOException;
}
