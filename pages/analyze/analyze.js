// pages/analyze/analyze.js
const app = getApp()

Page({
  data: {
    code: '',
    name: '',
    basic: {
      code: '',
      name: '',
      market: '',
      current_price: 0,
      change_pct: 0
    },
    kdj: {
      k: 0, d: 0, j: 0, signal: ''
    },
    macd: {
      dif: 0, dea: 0, macd: 0, signal: ''
    },
    bollinger: {
      upper: 0, middle: 0, lower: 0, position: ''
    },
    ma: {
      ma5: 0, ma10: 0, ma20: 0, ma60: 0, trend: ''
    },
    techMoney: null,
    fundamental: null,
    riskScore: 0,
    suggestion: '',
    reason: []
  },

  onLoad(options) {
    const { code, name } = options
    this.setData({
      code,
      name: name ? decodeURIComponent(name) : code
    })
    this.loadAnalysis()
  },

  loadAnalysis() {
    wx.showLoading({ title: '分析中...' })

    wx.request({
      url: `${app.globalData.baseUrl}/analyze?code=${this.data.code}`,
      success: (res) => {
        wx.hideLoading()
        if (res.data.code === 0) {
          const data = res.data.data
          this.setData({
            basic: data.basic,
            kdj: data.technical.kdj,
            macd: data.technical.macd,
            bollinger: data.technical.bollinger,
            ma: data.technical.ma,
            techMoney: data.tech_money,
            fundamental: data.fundamental,
            riskScore: data.risk_score,
            suggestion: data.buy_suggestion,
            reason: data.reason
          })

          // 保存到历史
          this._saveHistory(data.basic)
        } else {
          wx.showToast({
            title: res.data.message || '分析失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.hideLoading()
        wx.showToast({
          title: '网络错误，请稍后重试',
          icon: 'none'
        })
      }
    })
  },

  _saveHistory(basic) {
    let history = wx.getStorageSync('history_stocks') || []
    history = history.filter(s => s.code !== basic.code)
    history.unshift({
      code: basic.code,
      name: basic.name,
      price: basic.current_price,
      change: basic.change_pct
    })
    if (history.length > 10) {
      history = history.slice(0, 10)
    }
    wx.setStorageSync('history_stocks', history)
  },

  goStrategy() {
    wx.navigateTo({
      url: `/pages/strategy/strategy?code=${this.data.code}&name=${encodeURIComponent(this.data.name)}`
    })
  },

  onPullDownRefresh() {
    this.loadAnalysis()
    wx.stopPullDownRefresh()
  }
})
