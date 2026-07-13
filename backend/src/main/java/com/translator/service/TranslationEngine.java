package com.translator.service;

import com.translator.dto.LanguageCode;

public interface TranslationEngine {

    String translate(String text, LanguageCode sourceLang, LanguageCode targetLang);

    String getEngineName();
}
