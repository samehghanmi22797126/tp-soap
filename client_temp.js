const soap = require("soap");

const WSDL_URL = "http://localhost:8000/temperature?wsdl";

async function main() {
  try {
    // Créer le client SOAP
    const client = await soap.createClientAsync(WSDL_URL);

    console.log("✅ Client Température connecté !");
    console.log(
      "🚀 Opérations disponibles:",
      Object.keys(client.TemperatureService.TemperaturePort)
    );
    console.log("\n--- Tests des conversions ---\n");

    // Test Celsius to Fahrenheit
    const c2fResult = await client.CelsiusToFahrenheitAsync({ celsius: 25 });
    console.log(`25°C -> Fahrenheit: ${c2fResult[0].fahrenheit}°F`);

    // Test Fahrenheit to Celsius
    const f2cResult = await client.FahrenheitToCelsiusAsync({ fahrenheit: 77 });
    console.log(`77°F -> Celsius: ${f2cResult[0].celsius}°C`);

    // Test Celsius to Kelvin
    const c2kResult = await client.CelsiusToKelvinAsync({ celsius: 0 });
    console.log(`0°C -> Kelvin: ${c2kResult[0].kelvin}K`);

  } catch (error) {
    console.error("Erreur de connexion:", error.message);
  }
}

main();
