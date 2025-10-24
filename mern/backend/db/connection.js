import { MongoClient, ServerApiVersion } from "mongodb";

// Use environment variables when available so the connection can be configured by Docker compose or the runtime.
const URI = process.env.MONGO_URI || "mongodb://mongodb:27017";
const DB_NAME = process.env.MONGO_DB || "employees";

const client = new MongoClient(URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

try {
  // Connect the client to the server
  await client.connect();
  // Send a ping to confirm a successful connection to the chosen database
  await client.db(DB_NAME).command({ ping: 1 });
  console.log(`Connected to MongoDB at ${URI} and using database \'${DB_NAME}\'`);
} catch (err) {
  console.error("Failed to connect to MongoDB:", err);
  // Fail fast: exit container so orchestration can restart or report the failure.
  process.exit(1);
}

let db = client.db(DB_NAME);

export default db;
