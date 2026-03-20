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
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5174")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public Cart getCart(@RequestParam String sessionId) {
        Cart cart = cartRepository.findBySessionId(sessionId);
        if (cart == null) {
            cart = new Cart(sessionId);
            cartRepository.save(cart);
        }
        return cart;
    }

    @PostMapping("/add")
    public CartItem addToCart(@RequestParam String sessionId, @RequestParam @NonNull Long productId, @RequestParam Integer quantity) {
        Cart cart = cartRepository.findBySessionId(sessionId);
        if (cart == null) {
            cart = new Cart(sessionId);
            cartRepository.save(cart);
        }

        Product product = productRepository.findById(productId).orElse(null);
        if (product == null) return null;

        CartItem cartItem = new CartItem(cart, product, quantity, product.getPrice());
        cartItemRepository.save(cartItem);

        // Update cart total
        double total = cartItemRepository.findByCart(cart).stream()
                .mapToDouble(item -> item.getPrice() * item.getQuantity())
                .sum();
        cart.setTotalPrice(total);
        cartRepository.save(cart);

        return cartItem;
    }

    @GetMapping("/items")
    public List<CartItem> getCartItems(@RequestParam String sessionId) {
        Cart cart = cartRepository.findBySessionId(sessionId);
        if (cart == null) return List.of();
        return cartItemRepository.findByCart(cart);
    }
}