import EngineModels from "../models";
import { makeContentsDB } from "./contents";
import { makeWordScoreDB } from "./wordScore";

const ContentsDB = makeContentsDB(EngineModels.Contents);
const WordScoreDB = makeWordScoreDB(EngineModels.WordScore);

const EngineDatas = {
  ContentsDB,
  WordScoreDB,
}

export default EngineDatas;