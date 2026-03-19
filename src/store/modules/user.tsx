import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { http } from '@/utils'
import type { Dispatch } from 'redux'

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
    token: localStorage.getItem('token_key') || '',
    userInfo: {}
  } as UserState,
  // 同步修改方法
  reducers: {
    setToken (state, action: PayloadAction<string>) {
      //登录redux
      state.token = action.payload
      //登录成功后，将token存储到本地存储
      localStorage.setItem('token_key', action.payload)
    },
    setUserInfo (state, action: PayloadAction<any>) {
      state.userInfo = action.payload
    }
  }
})

// 解构出actionCreater
const { setToken, setUserInfo } = userStore.actions

// 获取reducer函数
const userReducer = userStore.reducer

// 异步方法封装
const fetchLogin = (loginForm: { mobile: string; code: string }) => {
  return async (dispatch: Dispatch) => {
    const res = await http.post('/authorizations', loginForm)
    // 登录成功后设置 token
    dispatch(setToken(res.data.token))
  }
}

export { setToken, setUserInfo, fetchLogin }

export default userReducer