package com.lattebreak.lattebreak.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.lattebreak.lattebreak.DTO.ProductResponseDTO;
import com.lattebreak.lattebreak.DTO.Status;
import com.lattebreak.lattebreak.Model.Product;
import com.lattebreak.lattebreak.Repository.ProductRepository;

import jakarta.transaction.Transactional;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final String UPLOAD_DIR = "src/main/resources/static/uploads/";

    public ProductService(ProductRepository productRepository){
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts(){
        return productRepository.findAll();
    }

    @Transactional
    public ProductResponseDTO addProduct(ProductResponseDTO dto) {
        if (dto.name() == null || dto.name().isEmpty()) {
            throw new IllegalArgumentException("Product name cannot be empty");
        }

        Product product = new Product();
        product.setName(dto.name());
        product.setDescription(dto.description());
        product.setCategory(dto.category());
        product.setPrice(dto.price());
        product.setImageUrl(dto.imageUrl());

        Product savedProduct = productRepository.save(product);

        return convertToDTO(savedProduct);
    }

    public String uploadImage(MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            throw new RuntimeException("Please select a file to upload");
        }

        Path path = Paths.get(UPLOAD_DIR);
        if (!Files.exists(path)) {
            Files.createDirectories(path);
        }

        String originalName = file.getOriginalFilename().replaceAll("\\s+", "_");
        String fileName = System.currentTimeMillis() + "_" + originalName;
        Path filePath = path.resolve(fileName);

        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        return "/uploads/" + fileName;
    }

    @Transactional
    public ProductResponseDTO updateProduct(Long id, ProductResponseDTO 
        productResponseDTO, MultipartFile file) throws Exception{
        Product existing = productRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Product already exiting"));

        existing.setName(productResponseDTO.name());
        existing.setDescription(productResponseDTO.description());
        existing.setCategory(productResponseDTO.category());
        existing.setPrice(productResponseDTO.price());
        existing.setStatus(productResponseDTO.status());

        if(file != null && !file.isEmpty()){
            String newImageUrl = uploadImage(file);
            existing.setImageUrl(newImageUrl);
        }

        Product updatedProduct = productRepository.save(existing);
        return convertToDTO(updatedProduct);
    }

    private ProductResponseDTO convertToDTO(Product product) {
        return new ProductResponseDTO(
            product.getId(),
            product.getName(),
            product.getCategory(),
            product.getStatus(),
            product.getPrice(),
            product.getImageUrl(),
            product.getDescription()
        );
    }
}
