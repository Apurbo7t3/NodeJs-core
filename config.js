require("dotenv").config();

const config = {
  app: {
    name: process.env.APP_NAME || "default App",
    version: process.env.APP_VERSION || "1.1.1.1",
    port: process.env.PORT || 7000,
    node: process.env.NODE,
  },
};

console.log(config.app);

module.exports = config;
