/*
 * @Date: 2022-09-25 20:05:01
 * @Description: tab面板的操作方法
 */

/** 自定义 DOM 属性名：关闭当前标签时传递跳转路径，HTML 属性统一使用小写 */
export const TAB_CLOSE_NEXT_PATH_ATTR = 'nextpath'

/** 关闭当前标签 */
export const closeCurrentTab = (nextPath?: string) => {
  /** 拿到tab组件 */
  const tab = document.getElementById('vueAdminBoxTabCloseSelf')
  if (nextPath) {
    /** 设置下一个tab的路径 */
    tab?.setAttribute(TAB_CLOSE_NEXT_PATH_ATTR, nextPath)
  }
  /** 触发tab事件点击 */
  tab?.click()
  if (nextPath) {
    setTimeout(() => {
      /** 清除下一个tab的路径 */
      tab?.removeAttribute(TAB_CLOSE_NEXT_PATH_ATTR)
    }, 100)
  }
}

/** 关闭其他标签 */
export const closeOtherTab = () => {
  /** 拿到tab组件 */
  const tab = document.getElementById('vueAdminBoxTabCloseOther')
  /** 触发tab事件点击 */
  tab?.click()
}

/** 关闭所有标签 */
export const closeAllTab = () => {
  /** 拿到tab组件 */
  const tab = document.getElementById('vueAdminBoxTabCloseAll')
  /** 触发tab事件点击 */
  tab?.click()
}

/** 刷新当前标签 */
export const refreshCurrentTab = () => {
  /** 拿到tab组件 */
  const tab = document.getElementById('vueAdminBoxTabRefresh')
  /** 触发tab事件点击 */
  tab?.click()
}