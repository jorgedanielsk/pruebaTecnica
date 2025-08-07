import { useState, useEffect } from 'react'

export function UseFetch(url){

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
    useEffect (()=> {

        setLoading(true)
        setError(null)
        
        fetch(url)
        .then((response) => {
            if(!response.ok){
                throw new Error(`HTTP error: ${response.status}`)
            }
            return response.json()
        })
        .then((data) => {
            setData(data)
        })
        .catch((error) => {
            setError(error)
        })
        .finally(() => {
            setLoading(false)
        })

    }, [url])


    return { data, loading, error };
}