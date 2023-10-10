interface ContentsObject {
  pageID: number
  url: string
  contents: string
  externalScore: number
}

interface WordScoreObject {
  word: string
  pageID: number
  score: number
}