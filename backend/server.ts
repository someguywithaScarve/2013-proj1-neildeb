//backend server script, import packages
import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
//model data
import ClothesItem from "./models/clothesItem";
//constants
const server: Express = express();
const port: number = 3000;
const { MONGO_URI } = process.env;
//middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//initiate connection
if (!MONGO_URI) {
  throw new Error("Mongo URI is not found in .env");
}
mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`Connected to DB\nServer is listening on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//db routes
//confirmation server is up
server.get("/", (req, res) => {
  res.send("Server is live");
});
//GET data api (show clothes)
server.get("/data", async (req, res) => {
  try {
    const data = await ClothesItem.find();
    res.status(200).send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});
//POST data api (new clothes)
server.post("/data", async (req, res) => {
  console.log("Request Body:");
  console.log(req.body);
  const {
    name,
    image,
    fit,
    category,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  } = req.body;

  let randomID: number;
  let existingArticle;
  do {
    randomID = parseInt((Math.random() * 10000 + 50).toFixed(0));

    existingArticle = await ClothesItem.findOne({ id: randomID });
  } while (existingArticle);

  const newArticle = new ClothesItem({
    id: randomID,
    name,
    image,
    fit,
    category,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  });
  try {
    await newArticle.save();
    res.status(201).send({ message: `Product created! ${newArticle.name}` });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Invalid data", error });
  }
});
//PATCH data api (alter existing clothes)
server.patch("/data/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const updatedItem = await ClothesItem.findOneAndUpdate(
      { id: id },
      req.body,
      { new: true },
    );
    if (!updatedItem)
      return res.status(404).json({ message: "Product not found" });
    res.status(201).json({ message: "Product updated!", updatedItem });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Product failed to update" });
  }
});
//DELETE data api (remove clothing item)
server.delete("/data/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const deletedItem = await ClothesItem.findOneAndDelete({
      id: id,
    });
    if (!deletedItem)
      return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: `Product with ID ${id} deleted!` });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Product failed to be removed" });
  }
});
