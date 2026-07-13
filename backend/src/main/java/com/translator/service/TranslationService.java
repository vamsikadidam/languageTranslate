package com.translator.service;

import com.translator.dto.LanguageCode;
import com.translator.dto.TranslationRequest;
import com.translator.dto.TranslationResponse;
import com.translator.exception.InvalidLanguagePairException;
import org.springframework.stereotype.Service;

@Service
public class TranslationService {

    private final TranslationEngine translationEngine;

    public TranslationService(TranslationEngine translationEngine) {
        this.translationEngine = translationEngine;
    }

    public TranslationResponse translate(TranslationRequest request) {
        validateLanguagePair(request.sourceLang(), request.targetLang());

        String trimmed = request.text().trim();
        String translated = translationEngine.translate(trimmed, request.sourceLang(), request.targetLang());

        return new TranslationResponse(
                translated,
                request.sourceLang(),
                request.targetLang(),
                translationEngine.getEngineName()
        );
    }

    private void validateLanguagePair(LanguageCode source, LanguageCode target) {
        if (source == target) {
            throw new InvalidLanguagePairException("Source and target languages must be different");
        }
        boolean validPair =
                (source == LanguageCode.EN && target == LanguageCode.ES)
                        || (source == LanguageCode.ES && target == LanguageCode.EN);
        if (!validPair) {
            throw new InvalidLanguagePairException("Only English and Spanish translation is supported");
        }
    }
}
