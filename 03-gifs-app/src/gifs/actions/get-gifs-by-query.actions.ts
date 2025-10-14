import { giphyApi } from '../api/giphy.api';
import type { Gif } from '../interfaces/gif.interfaces';

import type { GiphyResponse } from '../interfaces/giphy.response';


export const getGifsByQuery = async (query: string): Promise<Gif[]> => {
  //console.log('>>>KEY', import.meta.env.VITE_GIPHY_API_KEY)
  const response = await giphyApi<GiphyResponse>('/search', {
    params: {
      q: query,
      limit: 10,
    },
  });

  return response.data.data.map((gif) => ({
    id: gif.id,
    title: gif.title,
    url: gif.images.original.url,
    width: Number(gif.images.original.width),
    height: Number(gif.images.original.height),
  }));
};