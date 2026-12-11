// Description: This file is the entry point of the application.
import { connectRedis } from "./services/Redis_service";
import cookieParser from "cookie-parser";
import express from "express";
import mongoose from "mongoose";
import categoriesRouter from "./routes/Categories_routes";
import recommendRouter from "./routes/Recommends_routes";
import songRouter from "./routes/Song_routes";
import openaiRouter from "./routes/OpenAI_routes";
import uploadRouter from "./routes/upload_route";
import authRouter from "./routes/Auth_routes";
import userActivityRouter from "./routes/UserActivity_routes";
import playlistRouter from "./routes/playlist_routes";
import cors from "cors";
import { json, urlencoded } from "body-parser";
// import { connectRedis } from "./services/Redis_service";
import dotenv from "dotenv";
import path from "path";
dotenv.config();
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://music-explorer.com",
  "https://www.music-explorer.com",
];
const initApp = async () => {
  console.log("Initializing app");
  try {
    // Connect to MongoDB
    // console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.DATABASE_URL as string);
    const db = mongoose.connection;
    db.on("error", (error) => console.error(error));
    db.once("connected", () => console.log("Connected to MongoDB"));
    // Connect to Redis
    await connectRedis();

    // Initialize Express app
    const app = express();
    app.use(
      cors({
        origin: allowedOrigins,
        credentials: true,
      }),
    ); // Enable CORS for all routes
    app.use(json());
    app.use(cookieParser());
    app.use(urlencoded({ extended: true }));
    app.use(express.static(path.join(__dirname, "../public")));
    app.use("/auth", authRouter);
    app.use("/api/recommends", recommendRouter);
    app.use("/api/categories", categoriesRouter);
    app.use("/api/videoSong", songRouter);
    app.use("/api/playlist", playlistRouter);
    app.use("/api/upload", uploadRouter);
    app.use("/api/userActivity", userActivityRouter);
    app.use("/api/openai", openaiRouter);

    return app;
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error(e.message);
    }
  }
};

export default initApp;
