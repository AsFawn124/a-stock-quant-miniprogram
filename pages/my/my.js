// pages/my/my.js
const app = getApp()

Page({
  data: {
    app: app,
    userInfo: {},
    hasUserInfo: false
  },

  onLoad() {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    }
  },

  onShow() {
    this.setData({
      app: app
    })
  },

  getUserInfo(e) {
    if (e.detail.userInfo) {
      app.globalData.userInfo = e.detail.userInfo
      this.setData({
        userInfo: e.detail.userInfo,
        hasUserInfo: true
      })
    }
  },

  goHistory() {
    const history = wx.getStorageSync('history_stocks') || []
    if (history.length === 0) {
      wx.showToast({
        title: '暂无浏览历史',
        icon: 'none'
      })
      return
    }
    // 可以做一个历史页面，这里简化直接提示
    wx.showModal({
      title: '浏览历史',
      content: history.map(s => `${s.name}(${s.code})`).join('\n'),
      showCancel: false
    })
  },

  goFavorites() {
    const fav = wx.getStorageSync('favorites') || []
    if (fav.length === 0) {
      wx.showToast({
        title: '暂无自选股',
        icon: 'none'
      })
      return
    }
    wx.showModal({
      title: '我的自选',
      content: fav.map(s => `${s.name}(${s.code})`).join('\n'),
      showCancel: false
    })
  },

  clearHistory() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有浏览历史吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('history_stocks')
          wx.showToast({
            title: '已清除',
            icon: 'success'
          })
        }
      }
    })
  },

  showAbout() {
    wx.showModal({
      title: 'A股量化助手 v1.0',
      content: '🐱 萌宠量化助手\n基于多维度量化分析，帮助你更好做投资判断\n\n⚠️ 仅供参考，不构成投资建议',
      showCancel: false
    })
  },

  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('token')
          app.globalData.isLogin = false
          app.globalData.token = null
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })
          setTimeout(() => {
            wx.redirectTo({
              url: '/pages/login/login'
            })
          }, 1000)
        }
      }
    })
  }
})
