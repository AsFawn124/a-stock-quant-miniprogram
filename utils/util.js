// 工具函数

// 格式化价格
const formatPrice = (price) => {
  return typeof price === 'number' ? price.toFixed(2) : price
}

// 格式化涨跌幅
const formatChange = (change) => {
  const sign = change > 0 ? '+' : ''
  return `${sign}${change.toFixed(2)}%`
}

// 判断是否为A股代码
const isACode = (code) => {
  return /^[063]\d{5}$/.test(code)
}

// 存储历史
const saveHistory = (stock) => {
  let history = wx.getStorageSync('history_stocks') || []
  history = history.filter(s => s.code !== stock.code)
  history.unshift(stock)
  if (history.length > 10) {
    history = history.slice(0, 10)
  }
  wx.setStorageSync('history_stocks', history)
  return history
}

// 添加自选
const addFavorite = (stock) => {
  let fav = wx.getStorageSync('favorites') || []
  const exists = fav.some(s => s.code === stock.code)
  if (exists) {
    fav = fav.filter(s => s.code !== stock.code)
    wx.setStorageSync('favorites', fav)
    return { added: false, list: fav }
  } else {
    fav.push(stock)
    wx.setStorageSync('favorites', fav)
    return { added: true, list: fav }
  }
}

// 获取自选
const getFavorites = () => {
  return wx.getStorageSync('favorites') || []
}

module.exports = {
  formatPrice,
  formatChange,
  isACode,
  saveHistory,
  addFavorite,
  getFavorites
}
