// pages/pick/pick.js
const app = getApp()

Page({
  data: {
    loading: false,
    weights: {
      momentum: 1/3,
      value: 1/3,
      quality: 1/3
    },
    hotSectors: [
      { id: 'ai', name: 'AI/半导体' },
      { id: 'new_energy', name: '新能源汽车' },
      { id: 'consumption', name: '大消费' },
      { id: 'finance', name: '金融券商' },
    ],
    selectedSector: '',
    result: [],
    failureScenarios: [
      "1. 因子有效性切换：某一阶段价值因子失效，如2021年赛道行情中低PE跑输高PE",
      "2. 动量反转：高动量股票在风格切换时容易出现大幅回调",
      "3. 财务数据滞后：ROE和PE基于财报，有一个季度以上滞后",
      "4. 极端估值：成长股市盈率天然高，价值因子会持续排斥成长股",
      "5. 市值偏差：小市值股票估值分布不同，影响分位数计算准确性"
    ]
  },

  onLoad(options) {
    if (options.sector) {
      this.setData({
        selectedSector: options.sector
      })
    }
  },

  selectSector(e) {
    const id = e.currentTarget.dataset.id
    this.setData({
      selectedSector: id === this.data.selectedSector ? '' : id
    })
  },

  runPick() {
    const { weights, selectedSector } = this.data
    this.setData({ loading: true })
    wx.showLoading({ title: '选股中...' })

    wx.request({
      url: `${app.globalData.baseUrl}/pick/multi_factor`,
      method: 'POST',
      data: {
        weights,
        sector: selectedSector || null
      },
      success: (res) => {
        wx.hideLoading()
        this.setData({ loading: false })
        if (res.data.code === 0) {
          this.setData({
            result: res.data.data.result
          })
        } else {
          wx.showToast({
            title: res.data.message || '选股失败',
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
  },

  goStock(e) {
    const { code, name } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/analyze/analyze?code=${code}&name=${encodeURIComponent(name)}`
    })
  }
})
