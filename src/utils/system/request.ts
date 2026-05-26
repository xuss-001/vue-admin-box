import axios, { AxiosError, AxiosRequestConfig, AxiosResponse, AxiosInstance } from 'axios'
import store from '@/store'
import { ElMessage } from 'element-plus'
const baseURL: any = import.meta.env.VITE_BASE_URL

const service: AxiosInstance = axios.create({
  baseURL: baseURL,
  timeout: 5000
})

// 请求前的统一处理
service.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // JWT鉴权处理
    if (store.getters['user/token']) {
      config.headers['token'] = store.state.user.token
    }
    return config
  },
  (error: AxiosError) => {
    console.log(error) // for debug
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data
    if (res.code === 200) {
      return res
    } else {
      showError({
        code: res.code,
        msg: res.msg || res.message,
        message: res.message
      })
      return Promise.reject(res)
    }
  },
  (error: AxiosError) => {
    console.log(error) // for debug
    const response = error.response
    let errInfo: any = {}
    if (response) {
      errInfo = {
        code: response.status,
        msg: (response.data && (response.data as any).msg) || error.message,
        message: (response.data && (response.data as any).message) || error.message
      }
    } else {
      errInfo = {
        code: undefined,
        msg: error.message,
        message: error.message
      }
    }
    showError(errInfo)
    return Promise.reject(error)
  }
)

// 错误处理
function showError(error: any) {
  // token过期，清除本地数据，并跳转至登录页面
  if (error.code === 401 || error.code === 403) {
    store.dispatch('user/loginOut')
  } else {
    ElMessage({
      message: error.msg || error.message || '服务异常',
      type: 'error',
      duration: 3 * 1000
    })
  }
}

export default service
