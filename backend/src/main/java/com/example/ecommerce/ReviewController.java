package com.example.ecommerce;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:5174")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ProductRepository productRepository;

    @PostMapping
    public Review createReview(@RequestParam @NonNull Long productId, @RequestParam String customerName, 
                             @RequestParam Integer rating, @RequestParam String comment) {
        Product product = productRepository.findById(productId).orElse(null);
        if (product == null) return null;

        Review review = new Review(product, customerName, rating, comment);
        return reviewRepository.save(review);
    }

    @GetMapping
    public List<Review> getReviews(@RequestParam @NonNull Long productId) {
        Product product = productRepository.findById(productId).orElse(null);
        if (product == null) return List.of();
        return reviewRepository.findByProduct(product);
    }
}