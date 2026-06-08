import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import { betterAuth, string } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_DB_URI);

await client.connect();

const db = client.db("hireloop");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  database: mongodbAdapter(db,{
    client
  }),
user:{
  additionalFields:{
    role:{
      // type:string,
      // enum:["user","admin"],
      default:"seeker",
    }
  }
}
  // socialProviders: {
  //   github: {
  //     clientId: process.env.GITHUB_CLIENT_ID,
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET,
  //   },
  // },
});

// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";

// const client = new MongoClient(process.env.MONGO_DB_URI);
// const db = client.db("hireloop");

// export const auth = betterAuth({
//     emailAndPassword: { 
//     enabled: true, 
//   }, 
//   socialProviders: { 
//     github: { 
//       clientId: process.env.GITHUB_CLIENT_ID , 
//       clientSecret: process.env.GITHUB_CLIENT_SECRET, 
//     }, 
//   }, 
//   database: mongodbAdapter(db, {
//     // Optional: if you don't provide a client, database transactions won't be enabled.
//     client
//   }),
// });