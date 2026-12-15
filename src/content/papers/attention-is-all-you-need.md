---
title: "示例论文笔记：Attention Is All You Need"
description: "Transformer 开山之作的阅读笔记：自注意力机制、位置编码与复杂度分析。"
date: 2025-09-20
venue: "NeurIPS 2017 · 阅读笔记"
tags: ["Transformer", "NLP", "深度学习"]
pdf: "https://arxiv.org/abs/1706.03762"
bibtex: "@inproceedings{vaswani2017attention,\n  title={Attention Is All You Need},\n  author={Vaswani, Ashish and others},\n  booktitle={NeurIPS},\n  year={2017}\n}"
---

> 这是示例内容，换成你自己的论文或阅读笔记。

## 核心思想

完全抛弃循环与卷积，仅用 **自注意力机制** 建模序列依赖，实现并行化训练。

## 关键概念

- Scaled Dot-Product Attention：$Attention(Q,K,V)=softmax(QK^T/\sqrt{d_k})V$
- Multi-Head Attention：多组投影拼接，捕捉不同子空间信息
- Positional Encoding：正弦位置编码注入顺序信息

## 个人思考

自注意力的 $O(n^2)$ 复杂度催生了后续大量高效注意力变体（Linear Attention、FlashAttention 等）。
