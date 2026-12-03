package com.jothish.portfolio.dto;

import java.util.Map;

/** Simple JSON reply: success flag, a readable message and optional field errors. */
public record ApiResponse(boolean success, String message, Map<String, String> errors) {

    public static ApiResponse ok(String message) {
        return new ApiResponse(true, message, null);
    }

    public static ApiResponse fail(String message, Map<String, String> errors) {
        return new ApiResponse(false, message, errors);
    }
}
