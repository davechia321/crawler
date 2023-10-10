import { load as cheerLoad } from 'cheerio';
import { StopwordsEn, StemmerEn } from '@nlpjs/lang-en';
import { setlog } from "../../utils/setlog";
import EngineDatas from "../data-access";

const indexerService = {
    pageIndexing: async (id) => {
        console.log("pageIndexing", id);

        // get page data
        const pageData = await EngineDatas.ContentsDB.findOne({ filter: { pageID: id } });
        const pageDom = cheerLoad(pageData.contents);
        const headerText = pageDom('header').text().replace(/\n+/g, '').replace(/\{|\}/g, ' ')
        const pageText = (pageDom('body').text()).replace(/\n+/g, '').replace(/\{|\}/g, ' ')
        // console.log(headerText);

        // tokenize
        const stemmer = new StemmerEn();
        stemmer.stopwords = new StopwordsEn();
        var headerTokens = stemmer.tokenizeAndStem(headerText, false)
        var bodyTokens = stemmer.tokenizeAndStem(pageText, false)
        console.log(bodyTokens.length, headerTokens.length);

        // count token frequency
        const counts = {};
        bodyTokens.forEach(function (x) { counts[x] = (counts[x] || 0) + 100 / bodyTokens.length; });
        headerTokens.forEach(function (x) { counts[x] = (counts[x] || 0) + 300 / headerTokens.length; });
        console.log("counts", Object.keys(counts).length);

        // // add database
        Object.keys(counts).map(async (token) => {
            await EngineDatas.Indexer.create({
                word: token,
                score: counts[token],
                pageID: id
            })
        })
    }
}

export { indexerService };