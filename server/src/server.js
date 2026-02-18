const app = require("./app");
const { connectDb } = require("./config/db");
const { mongodbUri, port } = require("./config/env");

async function startServer() {
  await connectDb(mongodbUri);

  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on port ${port}`);
  });
}

startServer().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server", error);
  process.exit(1);
});
