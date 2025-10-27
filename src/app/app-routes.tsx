import {Routes, Route, Navigate} from "react-router-dom"
import {Users} from "../src/users";
import {Posts} from "../src/posts";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Navigate to='/users'/>}></Route>
            <Route path='/users' element={<Users/>}></Route>
            <Route path='/posts' element={<Posts/>}></Route>
        </Routes>
    )
}