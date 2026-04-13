const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const preprocessor = require("@badeball/cypress-cucumber-preprocessor");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      preprocessor.addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin.default(config)],
        })
      );
      return config;
    },
    specPattern: "cypress/e2e/**/*.feature", // Diz para o Cypress procurar arquivos Gherkin
    baseUrl: "http://site:8000", // Aponta para o container do site
    video: true, // Grava a execução para assistir!
    supportFile: false, // <-- Adicionei esta linha para desativar a busca do arquivo padrão
  },
});