// pages/index/index.js
const app = getApp()

Page({
  data: {
    nickname: '铲屎官',
    currentDate: '',
    marketOpen: false,
    searchKeyword: '',
    hotSectors: [
      { id: 'ai', name: 'AI算力', change: +3.2 },
      { id: 'new_energy', name: '新能源汽车', change: +1.8 },
      { id: 'consumption', name: '大消费', change: -0.5 },
      { id: 'finance', name: '金融券商', change: +0.8 },
    ],
    historyStocks: []
  },

  onLoad() {
    // 设置日期
    const now = new Date()
    const format = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`
    // 判断是否开盘 周一到周五 9:30-15:00
    const hour = now.getHours()
    const minute = now.getMinutes()
    const day = now.getDay()
    const isWeekend = day === 0 || day === 6
    const isTradingTime = (hour > 9 && hour < 15) || (hour === 9 && minute >= 30)
    this.setData({
      currentDate: format,
      marketOpen: !isWeekend && isTradingTime
    })

    // 读取历史浏览
    const history = wx.getStorageSync('history_stocks') || []
    this.setData({
      historyStocks: history
    })
  },

  onShow() {
    // 刷新历史浏览
    const history = wx.getStorageSync('history_stocks') || []
    this.setData({
      historyStocks: history
    })
  },

  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    })
  },

  onSearchConfirm(e) {
    this.setData({
      searchKeyword: e.detail.value
    })
    this.doSearch()
  },

  doSearch() {
    const keyword = this.data.searchKeyword.trim()
    if (!keyword) {
      wx.showToast({
        title: '请输入股票代码或名称',
        icon: 'none'
      })
      return
    }

    wx.showLoading({ title: '搜索中...' })
    
    wx.request({
      url: `${app.globalData.baseUrl}/search?q=${encodeURIComponent(keyword)}`,
      success: (res) => {
        wx.hideLoading()
        if (res.data.code === 0 && res.data.data.length > 0) {
          const stock = res.data.data[0]
          // 保存到历史
          this._saveToHistory(stock)
          // 跳转到分析页
          wx.navigateTo({
            url: `/pages/analyze/analyze?code=${stock.code}&name=${encodeURIComponent(stock.name)}`
          })
        } else {
          wx.showToast({
            title: '未找到相关股票',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.hideLoading()
        wx.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    })
  },

  _saveToHistory(stock) {
    let history = wx.getStorageSync('history_stocks') || []
    // 去重
    history = history.filter(s => s.code !== stock.code)
    // 添加到开头
    history.unshift({
      code: stock.code,
      name: stock.name,
      price: stock.price || 0,
      change: stock.change_pct || 0
    })
    // 最多保留10条
    if (history.length > 10) {
      history = history.slice(0, 10)
    }
    wx.setStorageSync('history_stocks', history)
  },

  goToAnalyze() {
    wx.switchTab({
      url: '/pages/analyze/analyze'
    })
  },

  goToStrategy() {
    wx.navigateTo({
      url: '/pages/strategy/strategy'
    })
  },

  goToPick() {
    wx.navigateTo({
      url: '/pages/pick/pick'
    })
  },

  goToRisk() {
    wx.navigateTo({
      url: '/pages/risk/risk'
    })
  },

  pickSector(e) {
    const sectorId = e.currentTarget.dataset.sector
    wx.navigateTo({
      url: `/pages/pick/pick?sector=${sectorId}`
    })
  },

  goHistoryStock(e) {
    const code = e.currentTarget.dataset.code
    wx.navigateTo({
      url: `/pages/analyze/analyze?code=${code}`
    })
  }
})
