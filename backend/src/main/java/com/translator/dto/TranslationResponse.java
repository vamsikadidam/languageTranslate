package com.translator.dto;

public record TranslationResponse(
        String translatedText,
        LanguageCode sourceLang,
        LanguageCode targetLang,
        String engine
) {
}
