const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const noteRoute = require("./routes/noteRoute");
const cors = require("cors");
const path = require("path");
dotenv.config();
const app = express();
const port = process.env.PORT;
const ___dirname = path.resolve();

const corsOption = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
// middleware
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
  app.use(cors(corsOption));
}

// notes route

app.use("/api/notes", noteRoute);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(___dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(___dirname, "../frontend", "dist", "index.html"));
  });
}

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`server http://localhost:${port} is running`);
  });
});
