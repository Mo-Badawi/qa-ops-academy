package com.nimbuscart.automation.config;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

/**
 * Reads config.properties once and exposes typed getters.
 *
 * WHY a dedicated ConfigReader instead of scattering literal URLs
 * and settings across every test class:
 *   - One place to change environment settings (local, staging, CI).
 *   - Tests stay readable — they ask for "the base URL", not a hardcoded string.
 *   - Loaded once (static block) and reused everywhere, which is both
 *     faster and prevents subtly different config being read in
 *     different places.
 */
public class ConfigReader {

    private static final Properties properties = new Properties();

    static {
        try (InputStream input = ConfigReader.class.getClassLoader()
                .getResourceAsStream("config.properties")) {
            if (input == null) {
                throw new RuntimeException("config.properties not found on the classpath.");
            }
            properties.load(input);
        } catch (IOException e) {
            throw new RuntimeException("Failed to load config.properties", e);
        }
    }

    // A -D option on the command line wins over the file: mvn test -Dheadless=true
    private static String setting(String key, String fallback) {
        return System.getProperty(key, properties.getProperty(key, fallback));
    }

    public static String baseUrl() {
        return setting("base.url", null);
    }

    public static String apiBaseUrl() {
        return setting("api.base.url", null);
    }

    public static String browser() {
        return setting("browser", "chrome");
    }

    public static boolean headless() {
        return Boolean.parseBoolean(setting("headless", "false"));
    }

    public static int explicitWaitSeconds() {
        return Integer.parseInt(setting("explicit.wait.seconds", "10"));
    }
}
