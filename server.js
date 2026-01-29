const connectMongoDB = require("./config/connection")
require("dotenv").config();
const express = require("express")
const app = express()
const cors = require("cors")
const userRouter = require("./routes/api/userRoutes");
const projectRouter = require("./routes/api/projectRoutes")
const taskRouter = require("./routes/api/taskRoutes")
 

PORT= process.env.PORT || 3000


app.use(express.json())
app.use(express.urlencoded())
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use("/api", userRouter);
app.use("/api", projectRouter);
app.use("/api", taskRouter);

connectMongoDB()
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
  })