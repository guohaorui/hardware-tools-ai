# 硬件工具导航 - WebStack风格

## 项目介绍

这是一个基于Vue3开发的WebStack风格导航页面，专注于收集和展示硬件工具相关的网站资源。项目使用纯HTML、CSS和JavaScript实现，无需构建工具，可以直接在浏览器中运行。

## 功能特点

- 基于Vue3的响应式设计
- WebStack风格的界面布局
- 分类展示各类网站资源
- 响应式布局，适配各种设备
- 简洁美观的卡片式设计

## 使用方法

1. 直接在浏览器中打开`index.html`文件即可查看效果
2. 如需添加或修改网站资源，编辑`main.js`文件中的`categories`数据即可

## 项目结构

```
├── index.html      # 主HTML文件
├── main.js         # Vue3应用主文件
├── style.css       # 样式文件
└── README.md       # 项目说明文件
```

## 自定义

- 修改网站分类：编辑`main.js`中的`categories`数组
- 添加新网站：在对应分类的`sites`数组中添加新的网站对象
- 修改样式：编辑`style.css`文件

## 网站对象格式

```javascript
{
  name: '网站名称',
  description: '网站描述',
  logo: '网站logo图片URL',
  url: '网站URL'
}
```

## 许可证

MIT