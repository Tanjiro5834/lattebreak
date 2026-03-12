package com.lattebreak.lattebreak.Model;

import com.lattebreak.lattebreak.DTO.Status;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "products") // Maps this class to the 'products' table in Postgres
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Matches BIGSERIAL in Postgres
    private Long id;
    
    private String name;
    
    @Column(columnDefinition = "TEXT") // Allows for longer descriptions
    private String description;
    
    private String category;
    private String price;
    
    @Column(name = "image_url")
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    private Status status;
}