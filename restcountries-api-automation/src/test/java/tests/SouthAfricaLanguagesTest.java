package tests;

import io.restassured.RestAssured;
import io.restassured.path.json.JsonPath;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.Map;

public class SouthAfricaLanguagesTest {
    @Test
    public void validateSouthAfricanSignLanguage() {
        RestAssured.baseURI = "https://restcountries.com/v3.1/name/south%20africa";
        Response response = RestAssured.given().when().get().then().statusCode(200).extract().response();
        JsonPath jsonPath = response.jsonPath();
        Map<String, String> languages = jsonPath.getMap("[0].languages");
        System.out.println("🗣 Languages: " + languages.values());
        Assert.assertTrue(languages.containsValue("South African Sign Language"),
                "❌ South African Sign Language not found among official languages.");
    }
}
