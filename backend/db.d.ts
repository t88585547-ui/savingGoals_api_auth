import sqlite3 from "sqlite3";
import { Database } from "sqlite";
declare let db: Database;
export declare const connectDatabase: () => Promise<Database<sqlite3.Database, sqlite3.Statement>>;
export { db };
//# sourceMappingURL=db.d.ts.map