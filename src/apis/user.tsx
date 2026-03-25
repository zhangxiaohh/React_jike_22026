//用户相关的接口
import { http } from '@/utils'

//1， 登录请求
export function loginAPI(loginForm: { mobile: string; code: string }) {
    return http.post('/authorizations', loginForm)
}

//2， 获取用户信息
export function getUserInfoAPI() {
    return http.get('/user/profile')
}

