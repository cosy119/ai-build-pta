import { defineConfig } from 'vitepress'

const base = '/ai-build-pta/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 实战教程',
  description: '用提示词把东西做出来',
  base,
  themeConfig: {
    nav: [
      { text: '课程目录', link: '/courses/' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换'
            }
          }
        }
      }
    },
    sidebar: [
      {
        text: '编程开发',
        collapsed: false,
        items: [
          { text: '用 AI 从零构建多科目在线判题平台', link: '/courses/01/' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/cosy119/ai-build-pta' }
    ],
    editLink: {
      pattern: 'https://github.com/cosy119/ai-build-pta/blob/main/docs/:path'
    },
    footer: {
      message: '内容以 CC BY-NC-SA 4.0 协议共享'
    }
  }
})
