package com.nebulytix.interview_app.repository;

import com.nebulytix.interview_app.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}