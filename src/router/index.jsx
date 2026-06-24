import { createBrowserRouter } from "react-router-dom";
import App from '../App';
import HomePage from '../pages/HomePage';
import PostPage from "../pages/PostPage";

// createBrowserRouter 创建路由实例
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true, 
        element: <HomePage />
      },
      {
        path: 'post/:id',
        element: <PostPage />
      }
    ]
  }
]);

export default router;