---
title: "用 Astro + GitHub Pages 搭建个人主页"
description: "记录这个网站的搭建过程：Astro 内容集合、canvas-nest 交互背景与 GitHub Actions 自动部署。"
date: 2026-12-15
tags: ["Astro", "建站", "前端"]
---

## 为什么选 Astro

内容驱动、默认零 JS、Markdown 即页面，非常适合个人站点。

## 关键点

- Content Collections 管理项目 / 论文 / 文章 / 奖项，加一个 md 文件自动更新主页预览与列表页
- canvas-nest.js 做多色粒子连线背景，叠加虚拟鼠标惯性
- GitHub Actions 自动构建部署，push 即上线
