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
    token: '',
    userInfo: {}
  } as UserState,
  // 同步修改方法
  reducers: {
    setToken (state, action: PayloadAction<string>) {
      state.token = action.payload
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