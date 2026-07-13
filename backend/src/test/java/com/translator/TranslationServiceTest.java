package com.translator;

import com.translator.dto.LanguageCode;
import com.translator.dto.TranslationRequest;
import com.translator.dto.TranslationResponse;
import com.translator.service.TranslationService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class TranslationServiceTest {

    @Autowired
    private TranslationService translationService;

    @Test
    void translatesEnglishToSpanishWithMockEngine() {
        TranslationResponse response = translationService.translate(
                new TranslationRequest("Hello world", LanguageCode.EN, LanguageCode.ES)
        );

        assertThat(response.translatedText().toLowerCase()).contains("hola");
        assertThat(response.engine()).isEqualTo("mock");
    }

    @Test
    void translatesSpanishToEnglishWithMockEngine() {
        TranslationResponse response = translationService.translate(
                new TranslationRequest("Hola mundo", LanguageCode.ES, LanguageCode.EN)
        );

        assertThat(response.translatedText().toLowerCase()).contains("hello");
        assertThat(response.engine()).isEqualTo("mock");
    }
}
