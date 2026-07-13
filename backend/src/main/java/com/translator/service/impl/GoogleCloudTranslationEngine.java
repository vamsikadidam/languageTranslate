package com.translator.service.impl;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.translator.dto.LanguageCode;
import com.translator.exception.TranslationServiceException;
import com.translator.service.TranslationEngine;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.time.Duration;
import java.util.List;
import java.util.Map;

@Service
@ConditionalOnProperty(name = "translation.engine", havingValue = "google")
public class GoogleCloudTranslationEngine implements TranslationEngine {

    private final WebClient webClient;
    private final String apiUrl;
    private final String apiKey;

    public GoogleCloudTranslationEngine(
            WebClient.Builder webClientBuilder,
            @Value("${translation.google.url}") String apiUrl,
            @Value("${TRANSLATION_API_KEY:}") String apiKey
    ) {
        this.apiUrl = apiUrl;
        this.apiKey = apiKey;
        this.webClient = webClientBuilder.build();
    }

    @Override
    public String translate(String text, LanguageCode sourceLang, LanguageCode targetLang) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new TranslationServiceException(
                    "TRANSLATION_API_KEY environment variable is not configured for Google Cloud Translation"
            );
        }

        try {
            GoogleTranslateResponse response = webClient.post()
                    .uri(apiUrl + "?key=" + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(Map.of(
                            "q", text,
                            "source", sourceLang.getCode(),
                            "target", targetLang.getCode(),
                            "format", "text"
                    ))
                    .retrieve()
                    .bodyToMono(GoogleTranslateResponse.class)
                    .block(Duration.ofSeconds(30));

            if (response == null
                    || response.data() == null
                    || response.data().translations() == null
                    || response.data().translations().isEmpty()
                    || response.data().translations().get(0).translatedText() == null) {
                throw new TranslationServiceException("Google Cloud Translation returned an empty response");
            }

            return response.data().translations().get(0).translatedText();
        } catch (WebClientResponseException ex) {
            throw new TranslationServiceException(
                    "Google Cloud Translation API error: " + ex.getStatusCode().value() + " " + ex.getStatusText(),
                    ex
            );
        } catch (TranslationServiceException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new TranslationServiceException("Failed to connect to Google Cloud Translation", ex);
        }
    }

    @Override
    public String getEngineName() {
        return "google";
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record GoogleTranslateResponse(@JsonProperty("data") GoogleData data) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record GoogleData(@JsonProperty("translations") List<GoogleTranslation> translations) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record GoogleTranslation(@JsonProperty("translatedText") String translatedText) {
    }
}
