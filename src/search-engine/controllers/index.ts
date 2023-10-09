import axios from "axios";
import { setlog } from "../../utils/setlog";
import EngineDatas from "../data-access";

const EngineController = {
  crawl: async (link: string) => {
    try {
      const response = await axios.get(link);
      const nextPageID = await EngineDatas.ContentsDB.getNextPageID();

      await EngineDatas.ContentsDB.create({
        pageID: nextPageID,
        contents: response.data.trim(),
        url: link,
      })

      console.log("contents_created::", nextPageID)
    } catch (err) {
      setlog("crawl", err.message)
    }
  }
}

export default EngineController;
