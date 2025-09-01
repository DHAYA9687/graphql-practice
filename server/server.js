import express, { json } from "express";
import { graphqlHTTP } from "express-graphql";
import dotenv from "dotenv"
import { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLNonNull, GraphQLInt, GraphQLList } from "graphql";
import ConnectDB from "./db.js";
import { schema } from "./schema/schema.js";
import cors from "cors"

const app = express();

dotenv.config();

app.use(cors());

const PORT = process.env.PORT || 5000;
ConnectDB()


app.use("/graphql", graphqlHTTP({
    graphiql: true,
    schema: schema
}))

app.listen(PORT, () => {
    console.log(`server is hosted on ${PORT}`)
})