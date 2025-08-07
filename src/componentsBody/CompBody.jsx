import './body.css'
import { UseFetch } from './useFetch.js'
import { useState } from 'react';



export function Card() {

    const [page, setPage] = useState(1)
    const [displayedUsers, setDisplayedUsers] = useState([])

    const { data, loading, error } = UseFetch(
        `https://frontend-test-assignment-api.abz.agency/api/v1/users?page=${page}`
    )




    if (loading) {
        return <div>Loading...</div>
    }

    if (error) {
        return <div>Error: {error.message}</div>
    }

    const BtnshowMore = () => {
        if (page < 10) {
            setDisplayedUsers(prev => [...prev, ...data.users])
            setPage(page + 1)
        }
    }

    const BtnshowLess = () => {
        if (page > 1) {
            setDisplayedUsers(prev => prev.slice(0, -data.users.length))
            setPage(page - 1)
        }
    }



    const faviIcon = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} className="icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>


    return (

        <>
            <div className='body-container-card'>
                {displayedUsers.map(user => (
                    <div className='body-card' key={user.id}>
                        <img src={user.photo} alt={user.photo} className='user-photo' />
                        <h2>{user.name}</h2>
                        <p>✉️ {user.email}</p>
                        <p>📞 {user.phone}</p>
                        <button className='btn-Delete'>
                            <span>{faviIcon}</span>
                            <span className='txt-Delete'>Delete</span>
                        </button>
                    </div>
                ))}
            </div>
            <button onClick={BtnshowMore} disabled={page >= 10}>show more</button>
            <button onClick={BtnshowLess} disabled={page <= 1}>show less</button>
        </>
    )
}



export function CompBody() {

    return <Card />

}