import axios from "axios";
import fs from "fs"
import { setlog } from "../../utils/setlog";
import EngineDatas from "../data-access";
import { saveFiles } from "../../utils";

const crawlService = {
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
    },
    crawlToFile: async (id: number) => {
        try {
            const urls = JSON.parse(fs.readFileSync('./build/list.json', "utf8"));
            const url = urls[id];
            const response = await axios.get(url);
            await saveFiles(`pages${id}`, response.data.trim())

            console.log("contents_created::", id, url)
        } catch (err) {
            setlog("crawl", err.message)
        }
    },
    crawlFromFile: async (id) => {
        try {
            const pageData = fs.readFileSync('./build/pages/pages' + id, 'utf8');
            const urls = JSON.parse(fs.readFileSync('./build/list.json', "utf8"));
            const url = urls[id];
            const nextPageID = id// await EngineDatas.ContentsDB.getNextPageID();

            await EngineDatas.ContentsDB.create({
                pageID: nextPageID,
                contents: pageData.trim(),
                url: url,
            })

            console.log("contents_created::", nextPageID)
        } catch (err) {
            setlog("crawlFromFile", err.message)
        }
    },
    crawlList: async () => {
        try {
            var perPage = 100;
            var crawlLists = []
            for (let i = 1; i <= 500; i++) {
                console.log("list", i);
                const res = await axios.get(`https://api.stackexchange.com/2.3/questions?site=stackoverflow&key=Ay0YM)hJRPnbjHBYMAfdxg((&pagesize=${perPage}&page=${i}`);
                // console.log(res.data.items);
                let links = res.data.items.map((item) => item.link);
                crawlLists = [...crawlLists, ...links]
            }

            await saveFiles(`list.json`, JSON.stringify(
                crawlLists,
                undefined,
                4
            ))
        } catch (err) {
            setlog("crawl", err.message)
        }
    }
}

export { crawlService };