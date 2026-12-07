const prisma = require("../prisma");

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: "asc" }
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: Number(req.params.id) }
    });
    if (!task) return res.status(404).json({ message: "Task tidak ditemukan" });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const newTask = await prisma.task.create({
      data: {
        title: req.body.title,
        description: req.body.description
      }
    });
    res.status(201).json({
      message: "Task berhasil dibuat",
      data: newTask
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const updated = await prisma.task.update({
      where: { id: Number(req.params.id) },
      data: req.body
    });
    res.json({
      message: `Task ${req.params.id} berhasil diupdate`,
      data: updated
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    await prisma.task.delete({
      where: { id: Number(req.params.id) }
    });
    res.json({
      message: `Task ${req.params.id} berhasil dihapus`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
