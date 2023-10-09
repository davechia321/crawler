import mongoose from "mongoose";
import { DatabaseError } from "../../@types/customError";

const makeWordScoreDB = (WordScoreModel: mongoose.Model<any>) => {
  return {
    create: async (data: Partial<WordScoreObject>) => {
      const newData = new WordScoreModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new DatabaseError("WordScore Database Error");
      }
      return saveData;
    },

    findOne: async ({ filter }: Partial<DataAccessParam>) => {
      return WordScoreModel.findOne(filter);
    },

    find: async ({ filter }: Partial<DataAccessParam>) => {
      return WordScoreModel.find(filter);
    },

    update: async ({ filter, update }: Partial<DataAccessParam>) => {
      return WordScoreModel.findOneAndUpdate(filter, update, { returnOriginal: false });
    },

    remove: async ({ filter }: Partial<DataAccessParam>) => {
      const res: any = await WordScoreModel.deleteOne(filter);
      return { found: res.n, deleted: res.deletedCount };
    },
  }
}

export { makeWordScoreDB };