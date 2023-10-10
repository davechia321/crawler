import mongoose from "mongoose";
import { DatabaseError } from "../../@types/customError";

const makeIndexer = (IndexerModel: mongoose.Model<any>) => {
  return {
    create: async (data: Partial<WordScoreObject>) => {
      // check if data is exist
      const existData = await IndexerModel.findOne({ word: data.word, pageID: data.pageID })
      if (!!existData) {
        await IndexerModel.findOneAndUpdate({ word: data.word, pageID: data.pageID }, data, { returnOriginal: false });
        return;
      }
      const newData = new IndexerModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new DatabaseError("Indexer Database Error");
      }
      return saveData;
    },

    findOne: async ({ filter }: Partial<DataAccessParam>) => {
      return IndexerModel.findOne(filter);
    },

    find: async ({ filter }: Partial<DataAccessParam>) => {
      return IndexerModel.find(filter);
    },

    findWithSort: async ({ filter }: Partial<DataAccessParam>) => {
      return IndexerModel.find(filter).sort({ score: -1 }).limit(1000);
    },

    update: async ({ filter, update }: Partial<DataAccessParam>) => {
      return IndexerModel.findOneAndUpdate(filter, update, { returnOriginal: false });
    },

    remove: async ({ filter }: Partial<DataAccessParam>) => {
      const res: any = await IndexerModel.deleteOne(filter);
      return { found: res.n, deleted: res.deletedCount };
    },
  }
}

export { makeIndexer };