import { useEffect, useState } from "react"
import type { User } from "../types"

interface UserProps {
    id: number
}
export const UserItem = ({id}: UserProps) => {
    const [user, setUsers] = useState<User | null>(null)
        const [error, setError] = useState<string | boolean>(false)
        const [loading, setLoading] = useState(false)
    
        const getUsers = async () => {
            setLoading(true)
            try {
                const response = await fetch('https://reqres.in/api/users/' + id, {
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
        }, [id])

        return (
            <div>
                {error && <div>ошибка {error}</div>}
                {loading && <div>загрузка данных</div>}
                {user && 
                <div>
                    <div>id: {user.id}</div>
                    <div>first: {user.first_name}</div>
                    <div>last: {user.last_name}</div>
                    <div>email: {user.email}</div>
                    <img src={user.avatar}/></div>}
            </div>
        )
    }