const Note = require("../models/notes");
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({createdAt:-1});
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error to get all Notes", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const createNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title: title, content: content });
    await newNote.save();
    res.status(201).json({ message: "Note created successfully!" });
  } catch (error) {
    console.error("Error to get all Notes", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const noteUpdate = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      {
        new: true,
      }
    );
    if (!noteUpdate)
      return res.status(404).json({ message: "note not found!" });
    res.status(200).json({
      message: "Note Updated Successfully!",
    });
  } catch (error) {
    console.error("Error to get all Notes", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
const deleteNote = async (req, res) => {
  try {
    const noteDelete = await Note.findByIdAndDelete(req.params.id);
    if (!noteDelete) return res.status(404).json({ message: "Note not found" });
    res.status(200).json({ message: "Note deleted successfully!" });
  } catch (error) {
    console.error("Error to Delete Notes", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
const getOneNote = async (req, res) => {
  try {
    const getNoteById = await Note.findById(req.params.id);
    if (!getNoteById)
      return res.status(404).json({ message: "Note not found" });
    res.status(200).json(getNoteById);
  } catch (error) {
    console.error("Error to get one Note", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
module.exports = {
  getNotes,
  createNotes,
  updateNote,
  deleteNote,
  getOneNote,
};
