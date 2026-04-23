const express = require("express");
const app = express();
const dbconnect = require("./utils/dbconnect");
const port = 4000;
const cors = require("cors");
const Routes = require("./Router/Routes");
app.use(express.json());
app.use(cors());
app.use("/auth", Routes);

dbconnect().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});
