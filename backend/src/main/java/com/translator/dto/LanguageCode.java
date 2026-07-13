package com.translator.dto;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum LanguageCode {
    EN("en"),
    ES("es");

    private final String code;

    LanguageCode(String code) {
        this.code = code;
    }

    @JsonValue
    public String getCode() {
        return code;
    }

    @JsonCreator
    public static LanguageCode fromValue(String value) {
        if (value == null) {
            throw new IllegalArgumentException("Language code must not be null");
        }
        String normalized = value.trim().toLowerCase();
        for (LanguageCode lang : values()) {
            if (lang.code.equals(normalized)) {
                return lang;
            }
        }
        throw new IllegalArgumentException("Unsupported language code: " + value);
    }

    public LanguageCode opposite() {
        return this == EN ? ES : EN;
    }
}
