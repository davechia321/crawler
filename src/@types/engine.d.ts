interface ContentsObject {
  pageID: number
  url: string
  contents: string
  externalScore: number
}

interface ContentsInfoObject {
  pageID: number
  score: number
}

interface WordScoreObject {
  word: string
  contents: ContentsInfoObject[]
}