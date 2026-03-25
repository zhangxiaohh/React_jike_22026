import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Dispatch } from 'redux'
import { setToken as _setToken, getToken, clearToken } from '@/utils/token'
import { loginAPI, getUserInfoAPI } from '@/apis/user'



// 定义用户信息和 Token 的类型
interface UserState {
  token: string
  userInfo: any 
}

const userStore = createSlice({
  name: 'user',
  // 数据状态
  initialState: {
    //优先从本地去获取数据
    token: getToken() || '',
    userInfo: {}
  } as UserState,
  // 同步修改方法
  reducers: {
    setToken (state, action: PayloadAction<string>) {
      //登录redux
      state.token = action.payload
      //登录成功后，将token存储到本地存储
      _setToken(state.token)
    },
    setUserInfo (state, action: PayloadAction<any>) {
      state.userInfo = action.payload
    },
    clearUserInfo (state) {
      state.token = ''
      state.userInfo = {}
      // 登录成功后，将token存储到本地存储
      clearToken()
    }
  }
})

// 解构出actionCreater
const { setToken, setUserInfo, clearUserInfo } = userStore.actions

// 获取reducer函数
const userReducer = userStore.reducer

// 异步方法封装
const fetchLogin = (loginForm: { mobile: string; code: string }) => {
  return async (dispatch: Dispatch) => {
    const res = await loginAPI(loginForm)
    // 登录成功后设置 token
    dispatch(setToken(res.data.token))
  }
}

// 异步方法封装
const fetchUserInfo = () => {
  return async (dispatch: Dispatch) => {
    const res = await getUserInfoAPI()
    // 登录成功后设置 token
    dispatch(setUserInfo(res.data))
  }
}

export { setToken, setUserInfo, fetchLogin, fetchUserInfo, clearUserInfo }

export default userReducer