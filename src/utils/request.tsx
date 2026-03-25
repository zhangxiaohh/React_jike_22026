import axios from 'axios'
import { getToken, clearToken } from './token'  
import router from '@/router'

const http = axios.create({
  baseURL: 'http://geek.itheima.net/v1_0',
  timeout: 5000
})

// 添加请求拦截器
http.interceptors.request.use((config)=> {
    //操作config 注入token数据
    //1.先获取token
    const token = getToken()
    //2.按照后端的格式要求去做token的拼接
    if(token) {
      //前面的是固定的写法由async提供 后面的是听后端的
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  }, (error)=> {
    return Promise.reject(error)
})

// 添加响应拦截器
http.interceptors.response.use((response)=> {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    return response.data
  }, (error)=> {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    // 1.判断是否是401状态码
    if (error.response && error.response.status === 401) {
      // 2.1 清除token
      clearToken()
      // 2.2 跳转到登录页
      router.navigate('/login')
      // 2.3 刷新页面
      window.location.reload()
    }
    return Promise.reject(error)
})

export { http }