import React, {type FormEvent} from "react";
import {useChangeFormData} from "../shared";
import {axiosInstance} from "../../app";
import {Button, Form} from "react-bootstrap";

interface Props {
    userCreated: () => void;
}

interface PostFormData {
    username: string;
    email: string;
    password: string;
}

export const UserForm: React.FC<Props> = ({userCreated}) => {
    const {formData, changeFormData} = useChangeFormData<PostFormData>({
        username: "",
        email: "",
        password: ""
    });

    const onCreateUser = (event: FormEvent) => {
        event.preventDefault();
        event.stopPropagation();

        if (!formData.username || !formData.email || !formData.password) {
            return;
        }

        axiosInstance.post('/users', {
            username: formData.username,
            email: formData.email,
            password: formData.password
        })
            .then(() => userCreated())
    }

    return (
        <Form onSubmit={event => onCreateUser(event)}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Имя</Form.Label>
                <Form.Control
                    onChange={event => changeFormData('username')(event.target.value)}
                    type="text"
                    placeholder="Введите"
                />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Почта</Form.Label>
                <Form.Control
                    onChange={event => changeFormData('email')(event.target.value)}
                    type="email"
                    placeholder="Введите"
                />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicCheckbox">
                <Form.Label>Пароль</Form.Label>
                <Form.Control
                    onChange={event => changeFormData('password')(event.target.value)}
                    type="text"
                    placeholder="Введите"
                />
            </Form.Group>

            <Button variant="primary" type="submit">
                Создать
            </Button>
        </Form>
    )
}