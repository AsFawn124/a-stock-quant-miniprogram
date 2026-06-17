// pages/login/login.js
const app = getApp()

Page({
  data: {
    isLogin: true,
    showCode: false,
    phone: '',
    password: '',
    code: '',
    codeText: '获取验证码',
    codeDisabled: false,
    agreed: false,
  },

  onLoad() {
    // 检查是否已经登录
    if (app.globalData.isLogin) {
      wx.switchTab({
        url: '/pages/index/index'
      })
    }
  },

  switchMode() {
    this.setData({
      isLogin: !this.data.isLogin,
      showCode: !this.data.isLogin
    })
  },

  onPhoneInput(e) {
    this.setData({
      phone: e.detail.value
    })
  },

  onPwdInput(e) {
    this.setData({
      password: e.detail.value
    })
  },

  onCodeInput(e) {
    this.setData({
      code: e.detail.value
    })
  },

  toggleAgree(e) {
    this.setData({
      agreed: e.detail.value.length > 0
    })
  },

  sendCode() {
    if (!/^1[3-9]\d{9}$/.test(this.data.phone)) {
      wx.showToast({
        title: '请输入正确手机号',
        icon: 'none'
      })
      return
    }

    let count = 60
    this.setData({
      codeDisabled: true,
      codeText: `${count}秒后重发`
    })

    const timer = setInterval(() => {
      count--
      if (count <= 0) {
        clearInterval(timer)
        this.setData({
          codeDisabled: false,
          codeText: '获取验证码'
        })
      } else {
        this.setData({
          codeText: `${count}秒后重发`
        })
      }
    }, 1000)

    // TODO: 调用API发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    })
  },

  handleSubmit() {
    const { isLogin, phone, password, code, showCode, agreed } = this.data

    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' })
      return
    }

    if (!password) {
      wx.showToast({ title: '请输入密码', icon: 'none' })
      return
    }

    if (!isLogin && !code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' })
      return
    }

    if (!agreed) {
      wx.showToast({ title: '请先同意用户协议', icon: 'none' })
      return
    }

    // 调用登录/注册API
    wx.showLoading({ title: isLogin ? '登录中...' : '注册中...' })

    const url = `${app.globalData.baseUrl}/${isLogin ? 'auth/login' : 'auth/register'}`
    wx.request({
      url,
      method: 'POST',
      data: {
        phone,
        password,
        code: isLogin ? undefined : code
      },
      success: (res) => {
        wx.hideLoading()
        if (res.data.code === 0) {
          // 保存token
          wx.setStorageSync('token', res.data.data.token)
          app.globalData.isLogin = true
          app.globalData.token = res.data.token
          
          wx.showToast({
            title: isLogin ? '登录成功' : '注册成功',
            icon: 'success'
          })
          
          setTimeout(() => {
            wx.switchTab({
              url: '/pages/index/index'
            })
          }, 1500)
        } else {
          wx.showToast({
            title: res.data.message || '操作失败',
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
  }
})
