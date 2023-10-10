import mongoose from "mongoose";
import { DatabaseError } from "../../@types/customError";

const makeContentsDB = (ContentsModel: mongoose.Model<any>) => {
  return {
    create: async (data: Partial<ContentsObject>) => {
      // check if pagedata is exist
      const existData = await ContentsModel.findOne({ url: data?.url });
      if (!!existData) {
        console.log("page data is exist");
        return;
      }
      const newData = new ContentsModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new DatabaseError("Contents Database Error");
      }
      return saveData;
    },

    findOne: async ({ filter }: Partial<DataAccessParam>) => {
      return ContentsModel.findOne(filter);
    },

    find: async ({ filter }: Partial<DataAccessParam>) => {
      return ContentsModel.find(filter);
    },

    getNextPageID: async () => {
      const result = await ContentsModel.count();
      return result;
    },

    update: async ({ filter, update }: Partial<DataAccessParam>) => {
      return ContentsModel.findOneAndUpdate(filter, update, { returnOriginal: false });
    },

    remove: async ({ filter }: Partial<DataAccessParam>) => {
      const res: any = await ContentsModel.deleteOne(filter);
      return { found: res.n, deleted: res.deletedCount };
    },
  }
}

export { makeContentsDB };