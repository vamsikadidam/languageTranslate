package com.translator.exception;

public class InvalidLanguagePairException extends RuntimeException {

    public InvalidLanguagePairException(String message) {
        super(message);
    }
}
