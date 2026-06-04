import db from "#db/client";

export default async function seed() {
  // Clear tables
  await db.query(`DELETE FROM files`);
  await db.query(`DELETE FROM folders`);

  // Insert folders
  const folderResults = await Promise.all([
    db.query(`INSERT INTO folders (name) VALUES ('Documents') RETURNING *`),
    db.query(`INSERT INTO folders (name) VALUES ('Pictures') RETURNING *`),
    db.query(`INSERT INTO folders (name) VALUES ('Music') RETURNING *`),
  ]);

  const [documents, pictures, music] = folderResults.map((r) => r.rows[0]);

  // Insert files
  await Promise.all([
    // Documents
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('resume.pdf', 12000, $1)`,
      [documents.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('notes.txt', 3000, $1)`,
      [documents.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('todo.md', 1500, $1)`,
      [documents.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('budget.xlsx', 9000, $1)`,
      [documents.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('ideas.docx', 5000, $1)`,
      [documents.id],
    ),

    // Pictures
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('cat.png', 200000, $1)`,
      [pictures.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('dog.jpg', 180000, $1)`,
      [pictures.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('vacation.jpeg', 250000, $1)`,
      [pictures.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('profile.png', 90000, $1)`,
      [pictures.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('banner.png', 120000, $1)`,
      [pictures.id],
    ),

    // Music
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('song1.mp3', 3000000, $1)`,
      [music.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('song2.mp3', 3200000, $1)`,
      [music.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('song3.mp3', 2800000, $1)`,
      [music.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('song4.mp3', 3500000, $1)`,
      [music.id],
    ),
    db.query(
      `INSERT INTO files (name, size, folder_id) VALUES ('song5.mp3', 3100000, $1)`,
      [music.id],
    ),
  ]);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
