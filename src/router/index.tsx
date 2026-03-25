import { createBrowserRouter } from 'react-router-dom'

import Login from '../pages/Login'
import Layout from '../pages/Layout'
import AuthRoute from '../components/AuthRoute'
import { lazy, Suspense } from 'react'



//借助lazy函数对组件进行导入（目的是实现路由的懒加载）
const Home = lazy(() => import('../pages/Home'))
const Article = lazy(() => import('../pages/Article'))
const Publish = lazy(() => import('../pages/Publish'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthRoute><Layout /></AuthRoute>,
    children: [
      {
        index: true,
        // suspense组件用于处理异步组件的加载状态
        // fallback属性用于指定异步组件加载过程中显示的内容 是组件加载过程中显示的UI
        element: <Suspense fallback={<div>loading...</div>}><Home /></Suspense>,
      },
      {
        path: '/article',
        element: <Suspense fallback={<div>loading...</div>}><Article /></Suspense>,
      },
      {
        path: '/publish',
        element: <Suspense fallback={<div>loading...</div>}><Publish /></Suspense>,
      },
    ]
  },
  {
    path: '/login',
    element: <Login />,
  },
])

export default router
