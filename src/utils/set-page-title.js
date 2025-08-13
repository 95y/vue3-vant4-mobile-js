import { appName } from '@/constants'

export default function setPageTitle(name) {
  const titleMap = {
    Home: '主页',
    Profile: '我的',
    Mock: '🗂️ Mock',
    Charts: '📊 图表',
    UnoCSS: '⚡ UnoCSS',
    Counter: '🍍 状态持久化',
    KeepAlive: '♻️ 页面缓存',
    ScrollCache: '📍 滚动缓存',
    Login: '🧑‍💻 登录',
    Register: '🧑‍💻 注册',
    ForgotPassword: '❓ 忘记密码',
    Settings: '⚙️ 设置',
    404: '⚠️ 404 页面',
    Undefined: '🤷 未定义标题',
  }

  const pageTitle = titleMap[name] || name
  window.document.title = name ? `${pageTitle} - ${appName()}` : appName()
}
