package com.translator.service.impl;

import com.translator.dto.LanguageCode;
import com.translator.service.TranslationEngine;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@ConditionalOnProperty(name = "translation.engine", havingValue = "mock", matchIfMissing = true)
public class MockTranslationEngine implements TranslationEngine {

    private static final Pattern WORD_PATTERN = Pattern.compile("[\\p{L}\\p{N}']+");

    private static final Map<String, String> EN_TO_ES = buildEnToEsDictionary();
    private static final Map<String, String> ES_TO_EN = buildEsToEnDictionary();

    @Override
    public String translate(String text, LanguageCode sourceLang, LanguageCode targetLang) {
        if (sourceLang == targetLang) {
            return text;
        }

        Map<String, String> dictionary = sourceLang == LanguageCode.EN ? EN_TO_ES : ES_TO_EN;
        StringBuilder result = new StringBuilder();
        Matcher matcher = WORD_PATTERN.matcher(text);
        int lastIndex = 0;

        while (matcher.find()) {
            result.append(text, lastIndex, matcher.start());
            result.append(translateToken(matcher.group(), dictionary));
            lastIndex = matcher.end();
        }

        result.append(text.substring(lastIndex));
        return result.toString();
    }

    @Override
    public String getEngineName() {
        return "mock";
    }

    private String translateToken(String token, Map<String, String> dictionary) {
        String stripped = token.replaceAll("^[^\\p{L}\\p{N}]+|[^\\p{L}\\p{N}]+$", "");
        if (stripped.isEmpty()) {
            return token;
        }

        String prefix = token.substring(0, token.indexOf(stripped));
        String suffix = token.substring(token.indexOf(stripped) + stripped.length());
        String lookupKey = stripped.toLowerCase(Locale.ROOT);

        String translated = dictionary.get(lookupKey);
        if (translated == null) {
            translated = stripped + "[Translated]";
        } else if (Character.isUpperCase(stripped.charAt(0))) {
            translated = capitalize(translated);
        }

        return prefix + translated + suffix;
    }

    private String capitalize(String value) {
        if (value.isEmpty()) {
            return value;
        }
        return Character.toUpperCase(value.charAt(0)) + value.substring(1);
    }

    private static Map<String, String> buildEnToEsDictionary() {
        Map<String, String> map = new LinkedHashMap<>();
        map.put("hello", "hola");
        map.put("hi", "hola");
        map.put("goodbye", "adiós");
        map.put("bye", "adiós");
        map.put("please", "por favor");
        map.put("thank", "gracias");
        map.put("thanks", "gracias");
        map.put("you", "tú");
        map.put("yes", "sí");
        map.put("no", "no");
        map.put("good", "bueno");
        map.put("morning", "mañana");
        map.put("afternoon", "tarde");
        map.put("evening", "noche");
        map.put("night", "noche");
        map.put("day", "día");
        map.put("how", "cómo");
        map.put("are", "estás");
        map.put("what", "qué");
        map.put("where", "dónde");
        map.put("when", "cuándo");
        map.put("why", "por qué");
        map.put("who", "quién");
        map.put("name", "nombre");
        map.put("my", "mi");
        map.put("your", "tu");
        map.put("is", "es");
        map.put("the", "el");
        map.put("a", "un");
        map.put("an", "un");
        map.put("and", "y");
        map.put("or", "o");
        map.put("to", "a");
        map.put("from", "de");
        map.put("with", "con");
        map.put("without", "sin");
        map.put("water", "agua");
        map.put("food", "comida");
        map.put("house", "casa");
        map.put("home", "casa");
        map.put("friend", "amigo");
        map.put("family", "familia");
        map.put("love", "amor");
        map.put("help", "ayuda");
        map.put("welcome", "bienvenido");
        map.put("world", "mundo");
        map.put("language", "idioma");
        map.put("translate", "traducir");
        map.put("translation", "traducción");
        map.put("english", "inglés");
        map.put("spanish", "español");
        map.put("today", "hoy");
        map.put("tomorrow", "mañana");
        map.put("yesterday", "ayer");
        map.put("time", "tiempo");
        map.put("work", "trabajo");
        map.put("school", "escuela");
        map.put("book", "libro");
        map.put("read", "leer");
        map.put("write", "escribir");
        map.put("speak", "hablar");
        map.put("listen", "escuchar");
        map.put("learn", "aprender");
        map.put("beautiful", "hermoso");
        map.put("happy", "feliz");
        map.put("sad", "triste");
        map.put("sorry", "lo siento");
        map.put("excuse", "disculpe");
        map.put("me", "me");
        map.put("we", "nosotros");
        map.put("they", "ellos");
        map.put("he", "él");
        map.put("she", "ella");
        map.put("it", "ello");
        map.put("this", "esto");
        map.put("that", "eso");
        map.put("here", "aquí");
        map.put("there", "allí");
        map.put("now", "ahora");
        map.put("later", "después");
        map.put("always", "siempre");
        map.put("never", "nunca");
        map.put("very", "muy");
        map.put("much", "mucho");
        map.put("little", "poco");
        map.put("big", "grande");
        map.put("small", "pequeño");
        map.put("new", "nuevo");
        map.put("old", "viejo");
        map.put("fast", "rápido");
        map.put("slow", "lento");
        map.put("open", "abrir");
        map.put("close", "cerrar");
        map.put("start", "empezar");
        map.put("stop", "parar");
        map.put("go", "ir");
        map.put("come", "venir");
        map.put("see", "ver");
        map.put("know", "saber");
        map.put("think", "pensar");
        map.put("want", "querer");
        map.put("need", "necesitar");
        map.put("can", "poder");
        map.put("will", "voluntad");
        map.put("do", "hacer");
        map.put("make", "hacer");
        map.put("get", "obtener");
        map.put("give", "dar");
        map.put("take", "tomar");
        map.put("find", "encontrar");
        map.put("use", "usar");
        map.put("try", "intentar");
        map.put("call", "llamar");
        map.put("ask", "preguntar");
        map.put("tell", "decir");
        map.put("say", "decir");
        map.put("feel", "sentir");
        map.put("leave", "salir");
        map.put("put", "poner");
        map.put("keep", "mantener");
        map.put("let", "dejar");
        map.put("begin", "comenzar");
        map.put("seem", "parecer");
        map.put("show", "mostrar");
        map.put("move", "mover");
        map.put("live", "vivir");
        map.put("believe", "creer");
        map.put("hold", "sostener");
        map.put("bring", "traer");
        map.put("happen", "suceder");
        map.put("must", "debe");
        map.put("should", "debería");
        map.put("could", "podría");
        map.put("would", "haría");
        map.put("may", "puede");
        map.put("might", "podría");
        return Map.copyOf(map);
    }

    private static Map<String, String> buildEsToEnDictionary() {
        Map<String, String> reverse = new LinkedHashMap<>();
        for (Map.Entry<String, String> entry : buildEnToEsDictionary().entrySet()) {
            reverse.putIfAbsent(entry.getValue(), entry.getKey());
        }
        reverse.put("estás", "are");
        reverse.put("gracias", "thanks");
        reverse.put("adiós", "goodbye");
        reverse.put("hola", "hello");
        reverse.put("sí", "yes");
        reverse.put("mañana", "morning");
        reverse.put("cómo", "how");
        reverse.put("qué", "what");
        reverse.put("dónde", "where");
        reverse.put("cuándo", "when");
        reverse.put("quién", "who");
        reverse.put("inglés", "english");
        reverse.put("español", "spanish");
        reverse.put("traducción", "translation");
        reverse.put("traducir", "translate");
        reverse.put("idioma", "language");
        reverse.put("bienvenido", "welcome");
        reverse.put("hermoso", "beautiful");
        reverse.put("feliz", "happy");
        reverse.put("triste", "sad");
        reverse.put("disculpe", "excuse");
        reverse.put("lo siento", "sorry");
        return Map.copyOf(reverse);
    }
}
