const express = require("express");
const {
  getNotes,
  createNotes,
  updateNote,
  deleteNote,
  getOneNote,
} = require("../controllers/noteController");
const router = express.Router();

router.get("/", getNotes);
router.get("/:id", getOneNote);
router.post("/", createNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
