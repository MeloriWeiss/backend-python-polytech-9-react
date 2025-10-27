import React, {type FormEvent} from "react";
import {Button, Form} from "react-bootstrap";
import {useChangeFormData} from "../shared";
import {axiosInstance} from "../../app";

interface Props {
    postCreated: () => void;
}

interface PostFormData {
    title: string;
    content: string;
    userId: number | null;
}

export const PostForm: React.FC<Props> = ({postCreated}) => {
    const {formData, changeFormData} = useChangeFormData<PostFormData>({
        title: "",
        content: "",
        userId: null
    });

    const onCreatePost = (event: FormEvent) => {
        event.preventDefault();
        event.stopPropagation();

        if (!formData.title || !formData.content || !formData.userId) {
            return;
        }

        axiosInstance.post('/posts', {
            title: formData.title,
            content: formData.content,
            user_id: formData.userId
        })
            .then(() => postCreated())
    }

    return (
        <Form onSubmit={event => onCreatePost(event)}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Заголовок</Form.Label>
                <Form.Control onChange={event => changeFormData('title')(event.target.value)} type="text"
                              placeholder="Введите"/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Контент</Form.Label>
                <Form.Control onChange={event => changeFormData('content')(event.target.value)} type="text"
                              placeholder="Введите"/>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicCheckbox">
                <Form.Label>Ваш ID</Form.Label>
                <Form.Control onChange={event => changeFormData('userId')(event.target.value)} type="text"
                              placeholder="Введите"/>
            </Form.Group>

            <Button variant="primary" type="submit">
                Создать
            </Button>
        </Form>
    )
}