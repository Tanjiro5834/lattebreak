package com.lattebreak.lattebreak.Repository;

import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.lattebreak.lattebreak.Model.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
}