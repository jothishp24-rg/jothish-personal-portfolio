package com.jothish.portfolio;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Checks the contact API with a temporary in-memory database. */
@SpringBootTest
@AutoConfigureMockMvc
class ContactApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void validMessageIsSaved() throws Exception {
        String json = """
                {"name":"Test User","email":"test@example.com","subject":"Hello","message":"Nice portfolio!"}
                """;
        mockMvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void invalidMessageIsRejected() throws Exception {
        String json = """
                {"name":"","email":"not-an-email","subject":"","message":""}
                """;
        mockMvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors.email").exists());
    }

    @Test
    void emptyBodyIsRejected() throws Exception {
        mockMvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isBadRequest());
    }
}
