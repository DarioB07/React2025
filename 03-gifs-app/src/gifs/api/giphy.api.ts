import axios from 'axios';

export const giphyApi = axios.create({
  baseURL: 'https://api.giphy.com/v1/gifs/search?',
  params: {
    lang: 'es',
    api_key: 'WM8z1TU9tteg3KT9mLAYIoLeYmvOJA6Y',//quemada, import.meta.env.VITE_GIPHY_API_KEY
  },
});

// bien, https://api.giphy.com/v1/gifs/search?api_key=WM8z1TU9tteg3KT9mLAYIoLeYmvOJA6Y&q=saitama&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips
// mal, https://api.giphy.com/v1/gifs/search/search?lang=es&api_key=WM8z1TU9tteg3KT9mLAYIoLeYmvOJA6Y&q=goku&limit=10