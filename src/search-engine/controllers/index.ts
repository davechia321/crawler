import { getErrorCode } from "../../utils/platform";
import { setlog } from "../../utils/setlog";
import services from "../services";
import EngineDatas from "../data-access";
import { getStableKey } from "../../utils";

const crawlController = {}
const indexerController = {}

const queryController = {
    query: async (req, res) => {
        try {
            const { queryText } = req.body;
            const tokens = services.queryService.tokenize(queryText);

            // find score related tokens;
            const scores = {}
            const scorePromises = tokens.map(async (token) => {
                // find urls related Token;
                const pages = await EngineDatas.Indexer.findWithSort({
                    filter: {
                        word: getStableKey(token)
                    }
                });
                pages.forEach(page => {
                    // if page contains word, add 100 (exist score) + frequency score
                    scores[page.pageID] = (scores[page.pageID] || 0) + page.score + 100;
                })
            });
            await Promise.all(scorePromises);
            var pageScoreList = Object.keys(scores).map((id) => ({ pageID: id, score: scores[id] }))
            pageScoreList = pageScoreList.sort((a, b) => b.score - a.score).slice(0, 100);

            // find page data
            const pagePromise = pageScoreList.map(async (pageInfo) => {
                const pagedata = await EngineDatas.ContentsDB.findOne({ filter: { pageID: pageInfo.pageID } });
                const pageContents = services.queryService.getMainContents(pagedata.contents);
                return {
                    url: pagedata.url,
                    contents: pageContents,
                    score: pageInfo.score
                }
            })
            var pageList = await Promise.all(pagePromise);

            return res.json({ pageList })
        } catch (err) {
            setlog("query::", err.message);
            const { errCode, errMsg } = getErrorCode(err);
            return res.status(errCode).send({ message: errMsg });
        }

    }
}
export default { crawlController, indexerController, queryController };
