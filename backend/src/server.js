const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const noteRoute = require("./routes/noteRoute");
const cors = require("cors");
dotenv.config();
const app = express();
const port = process.env.PORT;

const corsOption = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
// middleware
app.use(express.json());
app.use(cors(corsOption));
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`server http://localhost:${port} is running`);
  });
});

// notes route

app.use("/api/notes", noteRoute);
