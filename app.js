// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)
    
    // 检查登录状态
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.isLogin = true
    }
  },
  
  globalData: {
    isLogin: false,
    userInfo: null,
    baseUrl: 'https://your-api-domain.com/api', // 用户需要替换成自己的API地址
    token: null
  }
})
