import mongoose from "mongoose";
import app from "./app.js";
import config from "./app/config/config.js";

mongoose.connect(config.dbUrl)
  .then(() => {
    console.log("DB connected");
    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port}`);
    });
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });