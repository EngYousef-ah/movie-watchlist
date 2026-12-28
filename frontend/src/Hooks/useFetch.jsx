import { useEffect, useState } from "react"
import axios from 'axios'

export default function useFetch(endPoint) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        axios.get(`https://movie-watchlist-production-f2f3fe53.up.railway.app/api/${endPoint}`)
            .then((response) => {
                setData(response.data);
                setLoading(true);
                setError(null);
            })
            .catch((error) => {
                setError(error.message);
                console.log(`Error is: ${error}`);
            })
            .finally(() => {
                setLoading(false);
            })
    }, [endPoint])

    return { data, loading, error };
}
