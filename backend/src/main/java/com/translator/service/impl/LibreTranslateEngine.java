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
import java.util.Map;

@Service
@ConditionalOnProperty(name = "translation.engine", havingValue = "libretranslate")
public class LibreTranslateEngine implements TranslationEngine {

    private final WebClient webClient;
    private final String apiUrl;

    public LibreTranslateEngine(
            WebClient.Builder webClientBuilder,
            @Value("${translation.libretranslate.url}") String apiUrl
    ) {
        this.apiUrl = apiUrl;
        this.webClient = webClientBuilder.build();
    }

    @Override
    public String translate(String text, LanguageCode sourceLang, LanguageCode targetLang) {
        try {
            LibreTranslateResponse response = webClient.post()
                    .uri(apiUrl)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(Map.of(
                            "q", text,
                            "source", sourceLang.getCode(),
                            "target", targetLang.getCode(),
                            "format", "text"
                    ))
                    .retrieve()
                    .bodyToMono(LibreTranslateResponse.class)
                    .block(Duration.ofSeconds(30));

            if (response == null || response.translatedText() == null || response.translatedText().isBlank()) {
                throw new TranslationServiceException("LibreTranslate returned an empty response");
            }

            return response.translatedText();
        } catch (WebClientResponseException ex) {
            throw new TranslationServiceException(
                    "LibreTranslate API error: " + ex.getStatusCode().value() + " " + ex.getStatusText(),
                    ex
            );
        } catch (TranslationServiceException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new TranslationServiceException("Failed to connect to LibreTranslate", ex);
        }
    }

    @Override
    public String getEngineName() {
        return "libretranslate";
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record LibreTranslateResponse(
            @JsonProperty("translatedText") String translatedText
    ) {
    }
}
