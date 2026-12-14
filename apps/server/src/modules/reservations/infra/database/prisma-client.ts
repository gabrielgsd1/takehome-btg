import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client.js";

const adapter = new PrismaBetterSqlite3({ url: "file:./prisma/btg.db" });
const prismaClient = new PrismaClient({ adapter });

export default prismaClient