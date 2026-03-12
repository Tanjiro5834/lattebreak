package com.lattebreak.lattebreak.DTO;

public record ProductResponseDTO(
    Long id,
    String name,
    String category,
    Status status,
    String price,      // Matches your formatted string: "₱140 (M)..."
    String imageUrl,
    String description
) {}