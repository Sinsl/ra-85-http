import { useEffect, useState } from "react"
import type { User } from "../types"


export const UsersFunc = () => {
    const [users, setUsers] = useState<User[] | null>(null)
    const [error, setError] = useState<string | boolean>(false)
    const [loading, setLoading] = useState(false)

    const getUsers = async () => {
        setLoading(true)
        try {
            const response = await fetch('https://reqres.in/api/users', {
                headers: {
                    "x-api-key": "reqres-free-v1"
                }
            })
            console.log(response)
            if(response.ok) {
                const obj = await response.json()
                console.log(obj)
                setUsers(obj.data)
                setLoading(false)
            }
        } catch (error: unknown) {
            setUsers(null)
            setLoading(false)
            setError((error as Error).message)
        }
        
    }

    useEffect(() => {
        getUsers()
    }, [])
    return (
        <div>
            {error && <div>ошибка {error}</div>}
            {loading && <div>загрузка данных</div>}
            {users && users.length > 0 && 
            users.map(el => <div key={el.id}>
                <div>id: {el.id}</div>
                <div>first: {el.first_name}</div>
                <div>last: {el.last_name}</div>
                <div>email: {el.email}</div>
                <img src={el.avatar}/>
            </div>)}
        </div>
    )
}