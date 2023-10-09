import mongoose from "mongoose";
const Schema = mongoose.Schema;

const ContensInfo = new Schema({
  pageID: { type: Number, required: true },
  score: { type: Number, default: 0 },
})

const wordScore = new Schema({
  word: { type: String, required: true },
  contents: [ContensInfo]
})

const WordScore = mongoose.model("wordScroe", wordScore);

export { WordScore }
