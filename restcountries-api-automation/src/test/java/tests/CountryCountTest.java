package tests;

import io.restassured.RestAssured;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CountryCountTest {
    @Test
    public void validateTotalCountryCount() {
        RestAssured.baseURI = "https://restcountries.com/v3.1/all";
        Response response = RestAssured.given().when().get().then().statusCode(200).extract().response();
        int totalCountries = response.jsonPath().getList("$").size();
        System.out.println("🌍 Total countries found: " + totalCountries);
        Assert.assertEquals(totalCountries, 195, "❌ Expected 195 countries but got " + totalCountries);
    }
}
