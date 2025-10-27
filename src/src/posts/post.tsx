import React, {useState} from "react";
import {Button, Form} from "react-bootstrap";
import {axiosInstance} from "../../app";

export interface IPost {
    user_id: number;
    title: string;
    id: number;
    content: string;
    user: {
        id: number;
        username: string;
        email: string;
        password: string;
    }
}

interface Props {
    post: IPost;
    changePost: () => void;
}

export const Post: React.FC<Props> = ({post, changePost}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newContent, setNewContent] = useState('');

    const onAction = () => {
        if (isEditing && newContent) {
            axiosInstance.patch('posts/' + post.id, {
                content: newContent,
            })
                .then(() => changePost())
        }

        setNewContent('')
        setIsEditing(!isEditing);
    }

    const deletePost = () => {
        axiosInstance.delete('posts/' + post.id)
            .then(() => changePost())
    }

    const changeNewContent = (value: string) => {
        setNewContent(value);
    }

    return (
        <div key={post.id}>
            <div className="d-flex justify-content-between gap-4">
                <div>
                    <div>Автор: {post.user.username}</div>
                    <div>{post.content}</div>
                </div>
                <div style={{'height': 'min-content'}} className="d-flex flex-column gap-1">
                    <Button onClick={deletePost}>Удалить</Button>
                    <Button onClick={onAction}>{isEditing ? 'Сохранить' : 'Редактировать'}</Button>
                </div>
            </div>

            {isEditing &&
                <Form>
                    <Form.Group>
                        <Form.Label>Новый контент:</Form.Label>
                        <Form.Control
                            onChange={event => changeNewContent(event.target.value)}
                            type="text"
                            placeholder="Введите"
                        />
                    </Form.Group>
                </Form>
            }
        </div>
    )
}