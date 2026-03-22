const Task = require("../models/task");

exports.getTasks = async (req, res) => {
  try {
    const { clientId } = req.params;
    const tasks = await Task.find({ client_id: clientId });
    res.json(tasks);
  } catch {
    res.status(500).json({ message: "Error fetching tasks" });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, client_id } = req.body;

    if (!title || !client_id) {
      return res.status(400).json({ message: "Title & client required" });
    }

    const task = new Task(req.body);
    await task.save();

    res.status(201).json(task);
  } catch {
    res.status(500).json({ message: "Error creating task" });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(task);
  } catch {
    res.status(500).json({ message: "Update failed" });
  }
};