package com.hb.bookcollectionapi.controllers;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {
    "spring.datasource.password=test-db-password",
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.security.user.name=testuser",
    "spring.security.user.password=test-api-password"
})
public class SecurityIT {

  @Autowired private MockMvc mockMvc;

  @Test
  public void unauthenticatedCrudEndpointsReturn401() throws Exception {
    mockMvc
        .perform(MockMvcRequestBuilders.get("/books"))
        .andExpect(MockMvcResultMatchers.status().isUnauthorized());
    mockMvc
        .perform(
            MockMvcRequestBuilders.post("/books")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"T\",\"description\":\"D\",\"authorId\":1}"))
        .andExpect(MockMvcResultMatchers.status().isUnauthorized());
    mockMvc
        .perform(MockMvcRequestBuilders.delete("/books/1"))
        .andExpect(MockMvcResultMatchers.status().isUnauthorized());
    mockMvc
        .perform(
            MockMvcRequestBuilders.post("/authors")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"A\",\"email\":\"a@example.com\"}"))
        .andExpect(MockMvcResultMatchers.status().isUnauthorized());
  }

  @Test
  public void h2ConsoleIsBlocked() throws Exception {
    mockMvc
        .perform(MockMvcRequestBuilders.get("/h2-console"))
        .andExpect(MockMvcResultMatchers.status().is4xxClientError());
  }
}
