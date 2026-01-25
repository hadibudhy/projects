package com.hb.bookcollectionapi.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BookWithAuthor {
    private Long id;
    private String title;
    private String description;
    private Author author;
}
