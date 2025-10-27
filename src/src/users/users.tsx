import React, {useEffect, useState} from "react";
import {type IUser, User} from "./user.tsx";
import {axiosInstance} from "../../app";
import {Link} from "react-router-dom";
import {Button} from "react-bootstrap";
import {UserForm} from "./user-form.tsx";



export const Users: React.FC = () => {
    const [users, setUsers] = useState<IUser[]>();

    useEffect(() => {
        axiosInstance.get<{ users: IUser[] }>('users')
            .then(res => setUsers(res.data.users.reverse()))
    }, [])

    const onChangeList = () => {
        axiosInstance.get<{ users: IUser[] }>('users')
            .then(res => setUsers(res.data.users.reverse()))
    }

    return (
        <div className="mx-auto w-25">
            <div className="d-flex justify-content-between">
                <h3>Создание пользователя</h3>
                <Link to="/posts">
                    <Button>Посты</Button>
                </Link>
            </div>
            <UserForm userCreated={onChangeList} />
            <div className="pt-5 d-flex flex-column gap-3">
                {users?.map(user => (
                    <User user={user} changeUser={onChangeList} key={user.id}></User>
                ))}
            </div>
        </div>
    )
}