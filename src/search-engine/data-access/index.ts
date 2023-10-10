import EngineModels from "../models";
import { makeContentsDB } from "./contents";
import { makeIndexer } from "./indexer";

const ContentsDB = makeContentsDB(EngineModels.Contents);
const Indexer = makeIndexer(EngineModels.Indexer);

const EngineDatas = {
  ContentsDB,
  Indexer,
}

export default EngineDatas;