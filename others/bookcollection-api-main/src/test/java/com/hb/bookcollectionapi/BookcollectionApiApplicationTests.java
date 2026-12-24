package com.hb.bookcollectionapi;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = {
    "spring.datasource.password=test-db-password",
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.security.user.name=testuser",
    "spring.security.user.password=test-api-password"
})
class BookcollectionApiApplicationTests {

	@Test
	void contextLoads() {
	}

}
