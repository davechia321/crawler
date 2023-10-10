import { StopwordsEn, StemmerEn } from '@nlpjs/lang-en';
import { load as cheerLoad } from 'cheerio';

const queryService = {
    tokenize: (queryString) => {
        // tokenize
        const stemmer = new StemmerEn();
        stemmer.stopwords = new StopwordsEn();
        var tokens = stemmer.tokenizeAndStem(queryString, false);
        console.log(tokens);
        return tokens;
    },
    getMainContents: (pageHTML) => {
        const $ = cheerLoad(pageHTML);
        // const pageText = (pageDom('body').text()).replace(/\n+/g, '').replace(/\{|\}/g, ' ').replace(/\t/g, '')
        const title = $('meta[property="og:title"]').attr('content') || $('title').text() || $('meta[name="title"]').attr('content')
        const description = $('meta[property="og:description"]').attr('content') || $('meta[name="description"]').attr('content')
        const url = $('meta[property="og:url"]').attr('content')
        const site_name = $('meta[property="og:site_name"]').attr('content')
        const image = $('meta[property="og:image"]').attr('content') || $('meta[property="og:image:url"]').attr('content')
        const icon = $('link[rel="icon"]').attr('href') || $('link[rel="shortcut icon"]').attr('href')
        const keywords = $('meta[property="og:keywords"]').attr('content') || $('meta[name="keywords"]').attr('content');

        return `title : ${title},  description : ${description},  image : ${image}`
    }
}

export { queryService };