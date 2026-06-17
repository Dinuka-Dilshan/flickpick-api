export type GetTitleResponse = {
  data: { title: ImdbTitle | null };
};

type ImdbCastEdge = {
  node: {
    name: {
      id: string;
      nameText: { text: string };
      primaryImage: { url: string } | null;
    };
  };
};

type ImdbRelatedTitleEdge = {
  node: {
    id: string;
    titleText: { text: string };
    primaryImage: { url: string } | null;
    titleType: { text: string; id: string };
  };
};

export type ImdbTitle = {
  id: string;
  titleText: { text: string };
  titleType: { text: string; id: string };
  primaryImage: { url: string } | null;
  genres: { genres: { text: string; id: string }[] };
  ratingsSummary: { aggregateRating: number; voteCount: number };
  meterRanking: {
    currentRank: number;
    rankChange: { changeDirection: string; difference: number };
  } | null;
  plot: { plotText: { plainText: string } } | null;
  certificate: { rating: string } | null;
  releaseYear: { year: number } | null;
  runtime: { seconds: number } | null;
  cast: { edges: ImdbCastEdge[] };
  moreLikeThisTitles: { edges: ImdbRelatedTitleEdge[] };
};

export type ImdbSearchResponse = {
  d: ImdbSearchItem[];
  q: string;
  v: number;
};

export type ImdbSearchItem = {
  i?: { imageUrl: string; height: number; width: number };
  id: string;
  l: string;
  q: string;
  qid: string;
  rank?: number;
  s: string;
  y?: number;
};
