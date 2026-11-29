import { defineConfig } from 'vitepress'

// GitHub Pages 部署在子路径下：https://cosy119.github.io/ai-build-pta/
// 若换仓库名或改用自定义域名，只改这一处。
const base = '/ai-build-pta/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 实践教程',
  description: '跟着提示词，从零做出能跑的东西',
  base,
  cleanUrls: false,
  markdown: {
    // 教程正文里没有数学公式；开启 math 需要额外依赖 markdown-it-mathjax3，
    // 而且会让正文里的 $ 被误判成公式。以后真要写公式再加。
    math: false,
    lineNumbers: false
  },
  themeConfig: {
    logo: undefined,
    nav: [
      { text: '教程目录', link: '/courses/' },
      { text: '源码仓库', link: 'https://github.com/cosy119/ai-build-pta' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索教程',
            buttonAriaLabel: '搜索教程'
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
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
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' }
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/cosy119/ai-build-pta' }
    ],
    editLink: {
      pattern: 'https://github.com/cosy119/ai-build-pta/blob/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    footer: {
      message: '本仓库教程均有可复现的实测过程，欢迎按提示词自行重跑',
      copyright: '内容以 CC BY-NC-SA 4.0 协议共享'
    }
  }
})
