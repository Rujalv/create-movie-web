const API_KEY='4577ccd8f1c50f558090f333f031e38c';
const BASE_URL='https://api.themoviedb.org/3'


export const getPopularMoives = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data=await response.json()
    return data.results
};

export const searchMovies = async (query) => {
    const response =await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data=await response.json()
    return data.results
};