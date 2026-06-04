import app from "./app.js";
import db from "#db/client";

db.connect().then(() => {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});
