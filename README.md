# 喵量化 - A股量化分析小程序

🐱 萌宠风格 + 专业量化分析 = 铲屎官的炒股小助手

## 📱 功能概览

| 功能 | 说明 |
|------|------|
| 登录注册 | 萌宠风格登录注册，轻松开始 |
| 首页 | 搜索股票 + 功能入口 + 热门板块 + 最近浏览 |
| 个股分析 | 技术指标(KDJ/MACD/布林带/均线) + 技术资金共振 + 基本面 + 操作建议 |
| 策略回测 | 双均线交叉策略，自定义参数，回测统计，红队测试潜在失效场景 |
| 多因子选股 | 三因子模型（动量+价值+质量），自定义权重，按板块选股 |
| 风控审核 | 持仓检查，单票≤10%，行业≤30%，最大回撤≤20%，输出结论 |
| 个人中心 | 浏览历史、自选股、清除缓存、关于 |

## 🎨 UI 设计特点

- 萌宠欢迎风格，新手友好
- 卡片式布局，信息分层清晰
- 红绿颜色区分多空，一眼看懂
- 遵循主流股票类App交互设计
- 响应式布局，适配不同屏幕

## 📁 项目结构

```
a-stock-miniprogram/
├── app.js              # 小程序入口
├── app.json            # 全局配置
├── app.wxss            # 全局样式
├── api/
│   └── api.js         # API封装
├── utils/
│   └── util.js        # 工具函数
├── pages/
│   ├── login/         # 登录注册
│   ├── index/         # 首页
│   ├── analyze/       # 个股分析
│   ├── strategy/      # 策略回测
│   ├── pick/         # 多因子选股
│   ├── risk/         # 风控审核
│   └── my/           # 个人中心
├── static/
│   └── images/       # 静态图片资源
├── sitemap.json
└── project.config.json
```

## 🚀 开发部署

### 1. 导入项目

- 打开微信开发者工具
- 导入这个文件夹
- 修改 `project.config.json` 里的 `appid` 为你的微信小程序AppID

### 2. 配置后端API地址

修改 `app.js` 里的 `baseUrl`：

```javascript
globalData: {
  isLogin: false,
  userInfo: null,
  baseUrl: 'https://your-api-domain.com/api', // 改成你的后端地址
  token: null
}
```

### 3. 后端API

后端需要实现以下接口：

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/search?q=xxx` | 搜索股票 |
| GET | `/api/analyze?code=xxx` | 个股完整分析 |
| POST | `/api/strategy/double_ma` | 双均线策略回测 |
| POST | `/api/pick/multi_factor` | 多因子选股 |
| POST | `/api/risk/check` | 风控审核 |
| POST | `/api/auth/login` | 登录 |
| POST | `/api/auth/register` | 注册 |

### 4. 后端对接

使用我们已经开发好的Python后端：
```python
# 基于 Flask/FastAPI 很容易对接
# 核心分析逻辑已经在 a_stock_trader.py 实现
# 直接导入调用即可
from a_stock_trader import DualMAAStrategy, MultiFactorStockPicker, RiskAgent
```

## 🎯 核心分析维度

总计 **26个分析维度**：
- 技术指标 7维
- 技术资金共振 7维
- 基本面分析 5维
- 量化策略 3维
- 风控审核 4维

## 🔒 设计原则

1. ✅ **拒绝黑箱预测** - 不预测明日涨跌，只输出概率分析和数据整理
2. ✅ **用户体验优先** - 信息层级清晰，重要数据一眼可见
3. ✅ **A股本土化** - 考虑T+1、涨跌停、ST剔除等规则
4. ✅ **红队验证** - 每个策略自动列出潜在失效场景

## 📊 后端python依赖

```bash
pip install flask fastapi akshare pandas numpy requests uvicorn
```

## ⚠️ 免责声明

本软件仅供学习交流使用，不构成任何投资建议。股市有风险，投资需谨慎。

## 📝 License

MIT
