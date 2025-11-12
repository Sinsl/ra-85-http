import { Component, type ReactNode } from "react";
import type { User } from "../types";

interface UserClassState {
    users: User[],
    loading: boolean,
    error: Error | null | unknown
}

export class UsersClass extends Component<object, UserClassState> {
    constructor(props: object) {
        super(props)
        this.state = { users: [], loading: false, error: null}
    }

    async getUsers () {
        this.setState({loading: true})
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
                this.setState({users: obj.data, loading: false})
            }
        } catch (error) {
            this.setState({error, loading: false})
        }
        
    }

    componentDidMount(): void {
        this.getUsers()
    }

    render(): ReactNode {
        const {users, loading, error} = this.state;
        if(error) {
            return <div>ошибка {(error as Error).message}</div>
        }
        if(loading) {
            return <div>загрузка данных</div>
        }
        return <div>
            {users.map((el) => <div key={el.id}>
                <div>id: {el.id}</div>
                <div>first: {el.first_name}</div>
                <div>last: {el.last_name}</div>
                <div>email: {el.email}</div>
                <img src={el.avatar}/>
            </div>)}
        </div>
    }
}