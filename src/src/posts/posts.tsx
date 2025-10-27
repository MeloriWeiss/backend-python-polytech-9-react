import React, {useEffect, useState} from "react";
import {PostForm} from "./post-form";
import {axiosInstance} from "../../app";
import {type IPost, Post} from "./post";
import {Button} from "react-bootstrap";
import {Link} from "react-router-dom";

export const Posts: React.FC = () => {
    const [posts, setPosts] = useState<IPost[]>();

    useEffect(() => {
        axiosInstance.get<{ posts: IPost[] }>('posts')
            .then(res => setPosts(res.data.posts.reverse()))
    }, [])

    const onChangeList = () => {
        axiosInstance.get<{ posts: IPost[] }>('posts')
            .then(res => setPosts(res.data.posts.reverse()))
    }

    return (
        <div className="mx-auto w-25">
            <div className="d-flex justify-content-between">
                <h3>Создание поста</h3>
                <Link to="/users">
                    <Button>Пользователи</Button>
                </Link>
            </div>
            <PostForm postCreated={onChangeList}/>
            <div className="pt-5 d-flex flex-column gap-3">
                {posts?.map(post => (
                    <Post post={post} changePost={onChangeList} key={post.id}></Post>
                ))}
            </div>
        </div>
    )
}