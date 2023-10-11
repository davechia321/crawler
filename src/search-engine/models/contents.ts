import mongoose from "mongoose";
const Schema = mongoose.Schema;

const contents = new Schema({
  pageID: { type: Number, required: true, unique: true },

  url: { type: String, default: "" },
  contents: { type: String, default: "" },
  externalScore: { type: Number, default: 0 },
})

const Contents = mongoose.model("contents", contents);

export { Contents }
