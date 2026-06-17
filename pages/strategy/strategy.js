// pages/strategy/strategy.js
const app = getApp()

Page({
  data: {
    code: '',
    name: '',
    loading: false,
    params: {
      fast_ma: 5,
      slow_ma: 20,
      volume_multiple: 1.5,
      stop_loss: 0.07
    },
    result: null,
    failureScenarios: [
      "1. 极端单边行情：长期横盘或持续下跌中会频繁触发交叉产生多次假信号",
      "2. 2015年股灾：股灾期间均线交叉滞后，无法及时止损，会放大跌幅",
      "3. 2024年震荡市：波动率高，会频繁买卖，增加交易成本，胜率下降",
      "4. 流动性不足：个股成交量持续低迷时，成交量放大条件很难满足，信号稀少",
      "5. 趋势反转后：快速V型反转时，均线交叉信号滞后，错过最佳入场点"
    ]
  },

  onLoad(options) {
    if (options.code) {
      this.setData({
        code: options.code,
        name: options.name ? decodeURIComponent(options.name) : options.code
      })
    }
  },

  onFastMaChange(e) {
    this.setData({
      'params.fast_ma': parseInt(e.detail.value) || 5
    })
  },

  onSlowMaChange(e) {
    this.setData({
      'params.slow_ma': parseInt(e.detail.value) || 20
    })
  },

  onVolumeChange(e) {
    this.setData({
      'params.volume_multiple': parseFloat(e.detail.value) || 1.5
    })
  },

  onStopLossChange(e) {
    this.setData({
      'params.stop_loss': parseFloat(e.detail.value) || 0.07
    })
  },

  runBacktest() {
    const { code, params } = this.data
    this.setData({ loading: true })
    wx.showLoading({ title: '回测中...' })

    wx.request({
      url: `${app.globalData.baseUrl}/strategy/double_ma`,
      method: 'POST',
      data: {
        code: code,
        ...params
      },
      success: (res) => {
        wx.hideLoading()
        this.setData({ loading: false })
        if (res.data.code === 0) {
          this.setData({
            result: res.data.data
          })
        } else {
          wx.showToast({
            title: res.data.message || '回测失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.hideLoading()
        this.setData({ loading: false })
        wx.showToast({
          title: '网络错误，请稍后重试',
          icon: 'none'
        })
      }
    })
  }
})
