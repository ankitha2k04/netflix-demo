const API_KEY = "c1eac622";
const BASE = "https://www.omdbapi.com/";

export interface OmdbSearchResponse {
  Search?: { imdbID: string; Title: string; Year: string; Poster: string; Type?: string }[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

export interface OmdbByIdResponse {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Plot?: string;
  Runtime?: string;
  Genre?: string;
  Director?: string;
  Actors?: string;
  imdbRating?: string;
  Response: string;
  Error?: string;
}

async function get<T>(params: Record<string, string>): Promise<T> {
  const url = new URL(BASE);
  url.searchParams.set("apikey", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), { next: { revalidate: 300 } });
  if (!res.ok) throw new Error("OMDB request failed");
  return res.json();
}

/** Home rows: search by keyword. s=[query] */
export async function searchByKeyword(keyword: string): Promise<OmdbSearchResponse> {
  return get<OmdbSearchResponse>({ s: keyword });
}

/** Movie details for modal. i=[imdbID] */
export async function getById(imdbID: string): Promise<OmdbByIdResponse> {
  return get<OmdbByIdResponse>({ i: imdbID });
}
