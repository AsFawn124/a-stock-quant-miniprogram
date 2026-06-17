// pages/risk/risk.js
const app = getApp()

Page({
  data: {
    positions: [
      { code: '', name: '', weight: '', industry: '' }
    ],
    max_drawdown: '',
    loading: false,
    result: null
  },

  addPosition() {
    const positions = this.data.positions
    positions.push({ code: '', name: '', weight: '', industry: '' })
    this.setData({ positions })
  },

  deletePosition(e) {
    const index = e.currentTarget.dataset.index
    const positions = this.data.positions
    if (positions.length <= 1) {
      wx.showToast({
        title: '至少保留一行',
        icon: 'none'
      })
      return
    }
    positions.splice(index, 1)
    this.setData({ positions })
  },

  onWeightInput(e) {
    const index = e.currentTarget.dataset.index
    const value = parseFloat(e.detail.value) || ''
    const positions = this.data.positions
    positions[index].weight = value
    this.setData({ positions })
  },

  onIndustryInput(e) {
    const index = e.currentTarget.dataset.index
    const value = e.detail.value
    const positions = this.data.positions
    positions[index].industry = value
    this.setData({ positions })
  },

  onMaxDDInput(e) {
    this.setData({
      max_drawdown: parseFloat(e.detail.value) || ''
    })
  },

  doCheck() {
    const { positions, max_drawdown } = this.data
    
    // 验证
    const validPositions = positions.filter(p => p.code && p.weight && p.industry)
    if (validPositions.length === 0) {
      wx.showToast({
        title: '请至少添加一个持仓',
        icon: 'none'
      })
      return
    }
    
    if (!max_drawdown && max_drawdown !== 0) {
      wx.showToast({
        title: '请输入最大回撤',
        icon: 'none'
      })
      return
    }

    // 转换权重为小数
    const formatted = validPositions.map(p => ({
      ...p,
      weight: p.weight / 100  // 转换为小数
    }))

    this.setData({ loading: true })
    wx.showLoading({ title: '审核中...' })

    wx.request({
      url: `${app.globalData.baseUrl}/risk/check`,
      method: 'POST',
      data: {
        positions: formatted,
        max_drawdown: max_drawdown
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
            title: res.data.message || '审核失败',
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
