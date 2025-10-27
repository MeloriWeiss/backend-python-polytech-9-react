import React, {useState} from "react";
import {axiosInstance} from "../../app";
import {Button, Form} from "react-bootstrap";
import {useChangeFormData} from "../shared";

export interface IUser {
    id: number;
    password: string;
    username: string;
    email: string;
}

interface Props {
    user: IUser;
    changeUser: () => void;
}

interface UserFormData {
    username: string;
    email: string;
}

const initialUserFormData = {
    username: "",
    email: "",
}

export const User: React.FC<Props> = ({user, changeUser}) => {
    const [isEditing, setIsEditing] = useState(false);
    const {formData, setFormData, changeFormData} = useChangeFormData<UserFormData>(initialUserFormData);

    const onAction = () => {
        const username = formData.username;
        const email = formData.email;

        if (isEditing && (username || email)) {
            axiosInstance.patch('users/' + user.id, {
                username: username ? username : undefined,
                email: email ? email : undefined
            })
                .then(() => changeUser());
        }

        setFormData(initialUserFormData);
        setIsEditing(!isEditing);
    }

    const deletePost = () => {
        axiosInstance.delete('users/' + user.id)
            .then(() => changeUser())
    }

    return (
        <div key={user.id}>
            <div className="d-flex justify-content-between gap-4">
                <div>
                    <div>Пользователь: {user.username}</div>
                    <div>{user.email}</div>
                </div>
                <div style={{'height': 'min-content'}} className="d-flex flex-column gap-1">
                    <Button onClick={deletePost}>Удалить</Button>
                    <Button onClick={onAction}>{isEditing ? 'Сохранить' : 'Редактировать'}</Button>
                </div>
            </div>

            {isEditing &&
                <Form>
                    <Form.Group>
                        <Form.Label>Новое имя:</Form.Label>
                        <Form.Control
                            onChange={event => changeFormData('username')(event.target.value)}
                            type="text"
                            placeholder="Введите"
                        />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Новая почта:</Form.Label>
                        <Form.Control
                            onChange={event => changeFormData('email')(event.target.value)}
                            type="text"
                            placeholder="Введите"
                        />
                    </Form.Group>
                </Form>
            }
        </div>
    )
}