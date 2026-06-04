import express from "express";
import { getAllFiles, createFile } from "#db/queries/files.js";

import {
  getAllFolders,
  getFolderById,
  folderExists,
} from "#db/queries/folders.js";

const app = express();
app.use(express.json());

// GET /files
app.get("/files", async (req, res) => {
  const files = await getAllFiles();
  res.status(200).send(files);
});

// GET /folders
app.get("/folders", async (req, res) => {
  const folders = await getAllFolders();
  res.status(200).send(folders);
});

// GET /folders/:id
app.get("/folders/:id", async (req, res) => {
  const folder = await getFolderById(req.params.id);

  if (!folder) {
    return res.status(404).send({ error: "Folder not found" });
  }

  res.status(200).send(folder);
});

// POST /folders/:id/files
app.post("/folders/:id/files", async (req, res) => {
  const { id } = req.params;
  const { name, size } = req.body || {};

  if (!(await folderExists(id))) {
    return res.status(404).send({ error: "Folder not found" });
  }

  if (!req.body) {
    return res.status(400).send({ error: "Request body required" });
  }

  if (!name || !size) {
    return res.status(400).send({ error: "Missing required fields" });
  }

  const newFile = await createFile({
    name,
    size,
    folderId: id,
  });

  res.status(201).send(newFile);
});

export default app;
