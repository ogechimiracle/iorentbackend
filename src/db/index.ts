// import { drizzle } from "drizzle-orm/postgres-js";
// import postgres from "postgres";
// import "dotenv/config";
// import * as schema from "./schema/schema";

// console.log("DATABASE_URL:", process.env.DATABASE_URL);

// const connectionString = process.env.DATABASE_URL!;
// const client = postgres(connectionString);

// export const db = drizzle(client, { schema });


// import 'dotenv/config';
// import { drizzle } from 'drizzle-orm/node-postgres';

// import * as schema from './schema/index';

// export const db = drizzle(process.env.DATABASE_URL!,{
//    schema,
// });


import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import * as schema from './schema/index';

const pool = new Pool({
   connectionString: process.env.DATABASE_URL!,
});

export const db = drizzle(pool, { schema });