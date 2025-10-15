const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const port = process.env.PORT || 3000;

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API Todo",
      version: "1.0.0",
      description: "API exemple pour gérer des tâches (todos)",
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: "Serveur"
      }
    ]
  },
  apis: [ path.join(__dirname, 'routes', '*.js') ]
};

const specs = swaggerJsdoc(options);
module.exports = specs;
