import mongoose from "mongoose";
import logger from "./logger.config";
import serverConfig from ".";

export const connectDb = async () => {
  try {
    await mongoose.connect(serverConfig.DB_URL);
    logger.info("Connected to database");

    process.on("SIGINT", async () => {
      logger.info("Disconnected to database sucessfully");
      process.exit(0);
    });
  } catch (error) {
    logger.error("Failed to connect to database", error);
    process.exit(1);
  } 
};
