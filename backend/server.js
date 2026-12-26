import http from "node:http";
import express from "express";
import cookieParser from "cookie-parser";
import { initDb } from './src/config/initDb.js';
import authRoutes from './src/routes/authRoutes.js'
import groupRoutes from './src/routes/groupRoutes.js';
import { attachRealtime } from './src/socket/index.js';
import { notFound } from './src/middleware/notFound.js';
import { errorHandler } from './src/middleware/errorHandler.js';
import cors from "cors"
import path from "node:path";
import profileRoutes, { UPLOAD_ROOT } from "./src/routes/profileRoutes.js";
import { protect } from "./src/middleware/authMiddleware.js";

const app = express();
const PORT = process.env.PORT;

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}))
app.use(express.json());
app.use(cookieParser());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use('/api/auth', authRoutes)
app.use('/api/groups', groupRoutes)
app.use("/uploads/avatars", express.static(path.join(UPLOAD_ROOT, "avatars")));
app.use("/api/profile", protect, profileRoutes);

app.get("/", (req, res) => {
    res.send("Discuss Hub")
})

app.get("/api/health", (req, res) => {
    res.json({
        status: "Ok",
        message: "The server is healthy"
    })
})

app.get("/api/about", (req, res) => {
    res.json({
        project: "class",
        version: "v1.2.1"
    })
})

app.use(notFound);
app.use(errorHandler);
async function start() {
    try {

        await initDb();
        const server = http.createServer(app);
        const realtime = attachRealtime(server);
        // save unsaved drawings before the server stops
        for (const signal of ["SIGINT", "SIGTERM"]) {
            process.once(signal, async () => {
                await realtime.saveAll();
                process.exit(0);
            });
        }
        server.on("error", (error) => {
            if (error.code === "EADDRINUSE") {
                console.error(`Port ${PORT} is already in use. The backend may already be running; stop that process or set a different PORT.`);
            } else {
                console.error("Could not start the HTTP server:", error.message);
            }
            process.exit(1);
        });
        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
    } catch (error) {
        console.error("Could not start server:", error.message);
        process.exitCode = 1;
    }
}

start();
