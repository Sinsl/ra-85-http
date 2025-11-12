import { useState } from "react"
import { UserId } from "./UserId"
import { UserItem } from "./UserItem"


export const UserBox = () => {
    const [id, setId] = useState(1)

    const handlerNewId = (num: number) => {
        setId(num)
    }


    return (
        <div>
            <div>
                <UserId id={id} hendlerId={handlerNewId}/>
            </div>
            <div>
                <UserItem id={id}/>
            </div>
        </div>
    )
}