import db from "./client.js";
import { getAllFolders } from "./queries/folders.js";

async function seed() {
  await db.connect();

  await db.query("DELETE FROM files");
  await db.query("DELETE FROM folders");

  const folderNames = ["Documents", "Pictures", "Music"];

  for (const name of folderNames) {
    await db.query("INSERT INTO folders (name) VALUES ($1)", [name]);
  }

  const folders = await getAllFolders();

  for (const folder of folders) {
    for (let i = 1; i <= 5; i++) {
      await db.query(
        "INSERT INTO files (name, size, folder_id) VALUES ($1, $2, $3)",
        [`file${i}.txt`, i * 100, folder.id],
      );
    }
  }

  console.log("Database seeded.");
  await db.end();
}

seed();
