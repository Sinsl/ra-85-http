import { useEffect } from "react"

interface UserIdProps {
    id: number,
    hendlerId: (num: number) => void
}

export const UserId = ({id, hendlerId}: UserIdProps) => {


    const getRandomInt = (min: number, max: number) => {  
    min = Math.ceil(min); // округляем до ближайшего большего целого  
    max = Math.floor(max); // округляем до ближайшего меньшего целого  
    return Math.floor(Math.random() * (max - min + 1)) + min; // генерируем случайное целое число  
}  

    useEffect(() => {
        const timer = setTimeout(() => {
            let newId = getRandomInt(1, 12)
            if(newId === id) {
                newId = getRandomInt(1, 12)
            }
            hendlerId(newId)
        }, 1000)
        return () => clearTimeout(timer)
    })


    return (
        <h3>id={id}</h3>
    )
}