// client code
import MongoDBDatabase from "./classes/db/MongoDBDatabase.js";
import MySQLDatabase from "./classes/db/MySQLDatabase.js";

// when client calls the connect method, we are executing the steps to connect to a database in the correct order.
// so we don't need to worry about the details of how to connect to a database.
// We just need to call the connect method and the steps will be executed in the correct order
const sqlDatabase = new MySQLDatabase();
sqlDatabase.connect();

const mongoDatabase = new MongoDBDatabase();
mongoDatabase.connect();