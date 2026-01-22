package com.grocerry.product_services.service;

import com.grocerry.product_services.model.Category;
import com.grocerry.product_services.model.ProductData;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactor.core.scheduler.Schedulers;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;

@Service
public class ProductServiceIml implements ProductService{
    
    @Override
    public Flux<Category> getProducts() throws IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        return Mono.fromCallable(()->
                objectMapper.readValue(new ClassPathResource("/mock_data/products.json").getInputStream(), ProductData.class))
                .subscribeOn(Schedulers.boundedElastic())
                .flatMapMany(data->Flux.fromIterable(data.getCategories()));
    }
}
