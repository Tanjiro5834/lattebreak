package com.lattebreak.lattebreak.Controller;

import java.io.IOException;

import org.apache.catalina.connector.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import com.lattebreak.lattebreak.DTO.ProductResponseDTO;
import com.lattebreak.lattebreak.Service.ProductService;

public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService){
        this.productService = productService;
    }

    @PostMapping("/add")
    public ResponseEntity<ProductResponseDTO> createProduct(
            @RequestParam("file") MultipartFile file,
            @ModelAttribute ProductResponseDTO productDto) throws IOException {
        String imageUrl = productService.uploadImage(file);
        
        ProductResponseDTO updatedDto = new ProductResponseDTO( 
            null,
            productDto.name(), 
            productDto.category(), 
            productDto.status(),
            productDto.price(),
            imageUrl,
            productDto.description()
        );

        return ResponseEntity.ok(productService.addProduct(updatedDto));
    }

    @PutMapping("/update")
    public ResponseEntity<ProductResponseDTO> updateProduct(
        @PathVariable Long id,
        @RequestParam("value = file, required = false") MultipartFile file,
        @ModelAttribute ProductResponseDTO productResponseDTO) throws Exception{
        
        ProductResponseDTO dto = productService.updateProduct(id, productResponseDTO, file);
        return ResponseEntity.ok(dto);   
    }
}
