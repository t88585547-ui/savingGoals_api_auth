import sqlite3 from "sqlite3";
import { Database } from "sqlite";
export declare let db: Database;
export declare const connectDatabase: () => Promise<Database<sqlite3.Database, sqlite3.Statement>>;
//# sourceMappingURL=db.d.ts.map