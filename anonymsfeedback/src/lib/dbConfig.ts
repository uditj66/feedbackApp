import mongoose from "mongoose";
import { number } from "zod";
type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnection(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already connected to database");
    return;
  }
  try {
    const db = await mongoose.connect(process.env.MONGODB_URI!);
    // # TO-DO
    // console.log(db);
    // console.log(db.connections);

    connection.isConnected = db.connections[0].readyState;
    console.log("DB connected successfully");
    return;
  } catch (error) {
    console.log("DataBase connection failed");
    process.exit(1);
  }
}
export default dbConnection;
