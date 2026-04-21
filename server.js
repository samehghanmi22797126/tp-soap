const soap = require("soap");
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 8000;

// Implémentation des opérations du service
const calculatorService = {
  CalculatorService: {
    CalculatorPort: {
      // ➕ Addition
      Add: function (args) {
        const result = parseFloat(args.a) + parseFloat(args.b);
        console.log(`Add: ${args.a} + ${args.b} = ${result}`);
        return { result: result };
      },

      // ➖ Soustraction
      Subtract: function (args) {
        const result = parseFloat(args.a) - parseFloat(args.b);
        console.log(`Subtract: ${args.a} - ${args.b} = ${result}`);
        return { result: result };
      },

      // ✖ Multiplication
      Multiply: function (args) {
        const result = parseFloat(args.a) * parseFloat(args.b);
        console.log(`Multiply: ${args.a} * ${args.b} = ${result}`);
        return { result: result };
      },

      // ➗ Division
      Divide: function (args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: "DIVIDE_BY_ZERO" },
              Reason: { Text: "Division par zéro impossible" },
            },
          };
        }

        const result = parseFloat(args.a) / parseFloat(args.b);
        console.log(`Divide: ${args.a} / ${args.b} = ${result}`);
        return { result: result };
      },

      // 🔥 Modulo (NOUVEAU)
      Modulo: function (args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: "MODULO_BY_ZERO" },
              Reason: { Text: "Modulo par zéro impossible" },
            },
          };
        }

        const result = parseFloat(args.a) % parseFloat(args.b);
        console.log(`Modulo: ${args.a} % ${args.b} = ${result}`);
        return { result: result };
      },

      // ⚡ Power (NOUVEAU)
      Power: function (args) {
        const a = parseFloat(args.a);
        const b = parseFloat(args.b);

        // Gestion du cas où b est négatif et a est 0 (Division par zéro)
        if (a === 0 && b < 0) {
          throw {
            Fault: {
              Code: { Value: "POWER_OF_ZERO_NEGATIVE_EXPONENT" },
              Reason: { Text: "Puissance de zéro avec exposant négatif impossible (division par zéro)" },
            },
          };
        }

        const result = Math.pow(a, b);
        console.log(`Power: ${a} ^ ${b} = ${result}`);
        return { result: result };
      },
    },
  },
};

// 🌡 Service de conversion de température (EXERCICE 3)
const temperatureService = {
  TemperatureService: {
    TemperaturePort: {
      // 🌡 Celsius -> Fahrenheit
      CelsiusToFahrenheit: function (args) {
        const celsius = parseFloat(args.celsius);
        const fahrenheit = celsius * 9 / 5 + 32;
        console.log(`CelsiusToFahrenheit: ${celsius}°C = ${fahrenheit}°F`);
        return { fahrenheit: fahrenheit };
      },
      // 🌡 Fahrenheit -> Celsius
      FahrenheitToCelsius: function (args) {
        const fahrenheit = parseFloat(args.fahrenheit);
        const celsius = (fahrenheit - 32) * 5 / 9;
        console.log(`FahrenheitToCelsius: ${fahrenheit}°F = ${celsius}°C`);
        return { celsius: celsius };
      },
      // 🌡 Celsius -> Kelvin
      CelsiusToKelvin: function (args) {
        const celsius = parseFloat(args.celsius);
        const kelvin = celsius + 273.15;
        console.log(`CelsiusToKelvin: ${celsius}°C = ${kelvin}K`);
        return { kelvin: kelvin };
      },
    },
  },
};

// Lire le fichier WSDL
const wsdlPath = path.join(__dirname, "calculator.wsdl");
const wsdl = fs.readFileSync(wsdlPath, "utf8");

// Démarrer le serveur
app.listen(PORT, function () {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);

  // Créer le service Calculator
  const calcServer = soap.listen(app, "/calculator", calculatorService, wsdl);
  console.log(`🚀 WSDL Calculateur: http://localhost:${PORT}/calculator?wsdl`);

  // Créer le service Température
  const tempWsdlPath = path.join(__dirname, "temperature.wsdl");
  const tempWsdl = fs.readFileSync(tempWsdlPath, "utf8");
  const tempServer = soap.listen(app, "/temperature", temperatureService, tempWsdl);
  console.log(`🚀 WSDL Température: http://localhost:${PORT}/temperature?wsdl`);

  // Logs debug
  calcServer.log = function (type, data) {
    console.log(`[Calculator] [${type}]`, data);
  };
  tempServer.log = function (type, data) {
    console.log(`[Temperature] [${type}]`, data);
  };
});
