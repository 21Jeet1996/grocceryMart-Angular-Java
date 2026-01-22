package com.grocerry.product_services.controller;

import com.grocerry.product_services.model.Category;
import com.grocerry.product_services.model.ProductData;
import com.grocerry.product_services.service.ProductService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.io.IOException;

@CrossOrigin
@RequestMapping("/product")
@RestController
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/getProducts")
    public Flux<Category> getProductService() throws IOException {
        return productService.getProducts();
    }
}
