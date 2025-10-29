package tests;

import io.restassured.RestAssured;
import io.restassured.module.jsv.JsonSchemaValidator;
import org.testng.annotations.Test;
import java.io.File;
import static io.restassured.RestAssured.given;

public class SchemaValidationTest {
    @Test
    public void validateResponseSchema() {
        RestAssured.baseURI = "https://restcountries.com/v3.1/all";
        given().when().get()
            .then().assertThat().statusCode(200)
            .body(JsonSchemaValidator.matchesJsonSchema(new File("schemas/countries-schema.json")));
        System.out.println("✅ Schema validation passed successfully.");
    }
}
