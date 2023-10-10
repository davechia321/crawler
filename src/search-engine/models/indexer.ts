import mongoose from "mongoose";
const Schema = mongoose.Schema;

const indexer = new Schema({
  word: { type: String, required: true, index: true },
  pageID: { type: Number, required: true },
  score: { type: Number, default: 0, index: true },
})

const Indexer = mongoose.model("indexers", indexer);

export { Indexer }
