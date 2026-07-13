package com.translator.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record TranslationRequest(
        @NotBlank(message = "Text must not be blank")
        @Size(max = 5000, message = "Text must not exceed 5000 characters")
        String text,

        @NotNull(message = "Source language is required")
        LanguageCode sourceLang,

        @NotNull(message = "Target language is required")
        LanguageCode targetLang
) {
}
