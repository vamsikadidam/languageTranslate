package com.translator.exception;

public class TranslationServiceException extends RuntimeException {

    public TranslationServiceException(String message) {
        super(message);
    }

    public TranslationServiceException(String message, Throwable cause) {
        super(message, cause);
    }
}
