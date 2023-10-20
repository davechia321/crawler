import { crawlService } from "./crawler";
import { indexerService } from "./indexer";
import { queryService } from "./query"


const mainService = async () => {
    try {
        for (var i = 4880; i < 10000; i++) {
            // await crawlService.crawlToFile(i);
            // await crawlService.crawlFromFile(i);
            // await indexerService.pageIndexing(i);
        }
    } catch (error: any) {
        console.log("main service error", error.message);
    }
}

export default { crawlService, indexerService, queryService, mainService }