# 手机计算器应用

一个简洁美观的手机端计算器应用，使用 HBuilderX 架构开发。

## 功能特点

- 基本四则运算：加、减、乘、除
- 高级功能：百分比、正负号切换
- 响应式设计，适配各种手机屏幕
- 键盘支持，可使用电脑键盘操作
- iOS 风格的美观界面
- 实时计算显示

## 项目结构

```
calculator-app/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── calculator.js   # 计算器逻辑
├── manifest.json       # HBuilderX 配置文件
├── pages.json          # 页面配置文件
└── README.md           # 项目说明
```

## 使用方法

### 在 HBuilderX 中运行

1. 打开 HBuilderX
2. 导入项目文件夹 `calculator-app`
3. 选择运行到浏览器或真机
4. 即可使用计算器

### 直接在浏览器中打开

直接用浏览器打开 `index.html` 文件即可使用

## 技术栈

- HTML5
- CSS3 (Flexbox + Grid)
- JavaScript (ES6+)

## 开发说明

计算器采用面向对象的设计，主要功能包括：

- 数字输入和显示
- 运算符处理
- 计算逻辑
- 显示更新
- 键盘事件监听
- 响应式布局

## 浏览器兼容性

- Chrome 60+
- Safari 11+
- Firefox 55+
- Edge 79+
