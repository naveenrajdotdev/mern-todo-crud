const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

//TODO ---

// let todos = [];

//connecting Mongodb
mongoose
  .connect("mongodb://localhost:27017/crud")
  .then(() => console.log("db connected"))
  .catch((err) => console.log(err));

//creating schema
const todoSchema = new mongoose.Schema({
  title: {
    required: true,
    type: String,
  },
  description: {
    required: true,
    type: String,
  },
});

//creating model
const todoModel = mongoose.model("todo", todoSchema);

app.get("/todos", async (req, res) => {
  try {
    const todos = await todoModel.find();
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/todos", async (req, res) => {
  const { title, description } = req.body;

  // const newtodo = {
  //     id: todos.length+1,
  //     title,
  //     description}
  // todos.push(newtodo)
  // console.log(todos)

  try {
    const newTodo = new todoModel({ title, description });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.put("/todos/:id", async (req, res) => {
    try {
      const { title, description } = req.body;
    const id = req.params.id;
    const updateTodo = await todoModel.findByIdAndUpdate(
        id, 
        {title, description}
    );
    if (!updateTodo) {
      return res.status(404).json({err: "Todo not found"});
    }
    res.json(updateTodo)
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/todos/:id', async (req, res)=> {
    try{
        const id = req.params.id;
        const deleted = await todoModel.findByIdAndDelete(id)
        res.status(204).end();

        if (!deleted) {
        return res.status(404).json({ message: "Todo not found" });
}
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({ message: err.message})
    }
})

//TODO ---

const port = 3000;
app.listen(port, () => {
  console.log("server is running at: " + port);
});
