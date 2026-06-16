import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { admin } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGO_DB_URI);
const db = client.db(process.env.AUTH_DB_NAME);

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    database: mongodbAdapter(db, {
        // Optional: if you don't provide a client, database transactions won't be enabled.
        client
    }),
   user: {
    additionalFields: {
      accountType: {
        type: ["seeker", "recruiter"],
        required: false,
        defaultValue: "seeker",
        input: true,
      },
      plan: {
        type: "string",
        required: false,
        defaultValue: "seeker_free",
        input: true,
      },
    },
  },
    plugins: [
        admin()
    ]
});