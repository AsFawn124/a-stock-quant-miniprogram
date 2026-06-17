// API 封装
const app = getApp()

const baseUrl = app.globalData.baseUrl

// 股票搜索
export function searchStock(q) {
  return request({
    url: `${baseUrl}/search?q=${encodeURIComponent(q)}`,
    method: 'GET'
  })
}

// 单股分析
export function analyzeStock(code) {
  return request({
    url: `${baseUrl}/analyze?code=${code}`,
    method: 'GET'
  })
}

// 双均线回测
export function backtestDoubleMA(data) {
  return request({
    url: `${baseUrl}/strategy/double_ma`,
    method: 'POST',
    data
  })
}

// 多因子选股
export function multiFactorPick(data) {
  return request({
    url: `${baseUrl}/pick/multi_factor`,
    method: 'POST',
    data
  })
}

// 风控审核
export function riskCheck(data) {
  return request({
    url: `${baseUrl}/risk/check`,
    method: 'POST',
    data
  })
}

// 登录注册
export function authLogin(data) {
  return request({
    url: `${baseUrl}/auth/login`,
    method: 'POST',
    data
  })
}

export function authRegister(data) {
  return request({
    url: `${baseUrl}/auth/register`,
    method: 'POST',
    data
  })
}

function request(options) {
  return new Promise((resolve, reject) => {
    const token = app.globalData.token || wx.getStorageSync('token')
    const header = {
      'Content-Type': 'application/json'
    }
    if (token) {
      header['Authorization'] = `Bearer ${token}`
    }

    wx.request({
      ...options,
      header,
      success: (res) => {
        if (res.statusCode === 200) {
          if (res.data.code === 0) {
            resolve(res.data.data)
          } else {
            wx.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            })
            reject(res.data)
          }
        } else {
          wx.showToast({
            title: '网络错误',
            icon: 'none'
          })
          reject(res)
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}
