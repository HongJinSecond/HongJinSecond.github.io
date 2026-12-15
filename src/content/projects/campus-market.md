---
title: "示例项目：校园二手交易平台"
description: "基于 Spring Boot + Vue 的校园二手交易平台，支持商品发布、搜索与在线聊天。"
date: 2025-10-01
tags: ["Java", "Spring Boot", "Vue", "MySQL"]
repo: "https://github.com/HongJinSecond"
---

> 这是示例内容，把本文件换成你自己的项目即可（src/content/projects/ 下新建 .md 文件）。

## 项目背景

校园内二手物品交易需求旺盛，但缺乏统一平台。本项目提供了一个面向校内学生的交易系统。

## 技术实现

- **后端**：Spring Boot 提供 RESTful API，JWT 鉴权
- **前端**：Vue 3 + Element Plus
- **存储**：MySQL + Redis 缓存热点商品

```java
@GetMapping("/items/{id}")
public Item getItem(@PathVariable Long id) {
    return itemService.getById(id);
}
```

## 收获

熟悉了前后端分离开发流程与接口设计规范。
