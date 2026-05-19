# MathQuill Code Wiki

## 项目概述

**MathQuill** 是一个专为 Web 应用设计的数学公式编辑器，让用户可以轻松且美观地输入和编辑数学公式。

- **版本**: 0.10.1
- **许可证**: Mozilla Public License 2.0
- **主要技术栈**: TypeScript, Less (CSS), Node.js
- **维护者**: Han, Jeanine, Mary (maintainers@mathquill.com)

## 项目整体架构

```
MathQuill 架构概览
┌─────────────────────────────────────────────────────────────────┐
│                      公共 API 层 (publicapi.ts)                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │ StaticMath  │  │ MathField   │  │ TextField/InnerMathField│ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   控制器层 (controller.ts)                       │
│  - 管理编辑器实例                                               │
│  - 处理用户输入                                                 │
│  - 协调各服务模块                                               │
└─────────────────────────────────────────────────────────────────┘
                              │
            ┌─────────────────┼─────────────────┐
            ▼                 ▼                 ▼
┌──────────────────┐ ┌───────────────┐ ┌──────────────────┐
│   树模型层       │ │   服务层      │ │   命令/指令层    │
│ (tree.ts)        │ │  (services/)  │ │  (commands/)     │
│                  │ │               │ │                  │
│ • NodeBase       │ │ • latex.ts    │ │ • math.ts        │
│ • MathBlock      │ │ • keystroke.ts│ │ • text.ts        │
│ • MathCommand    │ │ • mouse.ts    │ │ • basicSymbols   │
│ • Cursor         │ │ • textarea.ts │ │ • advancedSymbols│
└──────────────────┘ └───────────────┘ └──────────────────┘
            │                 │                 │
            └─────────────────┼─────────────────┘
                              ▼
                     ┌───────────────┐
                     │   DOM/样式层  │
                     │  (css/, dom.ts)│
                     └───────────────┘
```

## 主要模块职责

### 1. 核心模块 (src/)

| 文件 | 职责描述 |
|------|---------|
| [publicapi.ts](file:///workspace/src/publicapi.ts) | 定义并导出 MathQuill 的公共 API，包括 `getInterface()`、`StaticMath`、`MathField` 等入口点 |
| [controller.ts](file:///workspace/src/controller.ts) | 控制器基类，管理编辑器实例的生命周期、事件处理和状态 |
| [tree.ts](file:///workspace/src/tree.ts) | 编辑树相关的基类和工具，包括节点操作、树遍历 |
| [cursor.ts](file:///workspace/src/cursor.ts) | 光标操作和选区管理 |
| [dom.ts](file:///workspace/src/dom.ts) | DOM 操作工具函数，包括元素创建、查找和操作 |
| [domFragment.ts](file:///workspace/src/domFragment.ts) | DOM 片段管理 |
| [utils.ts](file:///workspace/src/utils.ts) | 通用工具函数 |
| [unicode.ts](file:///workspace/src/unicode.ts) | Unicode 字符处理 |
| [browser.ts](file:///workspace/src/browser.ts) | 浏览器兼容性处理 |
| [animate.ts](file:///workspace/src/animate.ts) | 动画效果 |

### 2. 服务模块 (src/services/)

| 服务 | 职责描述 |
|------|---------|
| [aria.ts](file:///workspace/src/services/aria.ts) | ARIA 无障碍支持 |
| [latex.ts](file:///workspace/src/services/latex.ts) | LaTeX 渲染和导出 |
| [keystroke.ts](file:///workspace/src/services/keystroke.ts) | 键盘事件处理 |
| [mouse.ts](file:///workspace/src/services/mouse.ts) | 鼠标事件处理 |
| [textarea.ts](file:///workspace/src/services/textarea.ts) | 文本区域管理 |
| [exportText.ts](file:///workspace/src/services/exportText.ts) | 文本导出功能 |
| [focusBlur.ts](file:///workspace/src/services/focusBlur.ts) | 焦点管理 |
| [scrollHoriz.ts](file:///workspace/src/services/scrollHoriz.ts) | 水平滚动控制 |
| [parser.util.ts](file:///workspace/src/services/parser.util.ts) | 解析工具函数 |
| [saneKeyboardEvents.util.ts](file:///workspace/src/services/saneKeyboardEvents.util.ts) | 键盘事件规范化 |

### 3. 命令模块 (src/commands/)

| 模块 | 职责描述 |
|------|---------|
| [math.ts](file:///workspace/src/commands/math.ts) | 数学命令定义 |
| [text.ts](file:///workspace/src/commands/text.ts) | 文本命令定义 |
| [math/basicSymbols.ts](file:///workspace/src/commands/math/basicSymbols.ts) | 基本符号命令 |
| [math/advancedSymbols.ts](file:///workspace/src/commands/math/advancedSymbols.ts) | 高级符号命令 |
| [math/commands.ts](file:///workspace/src/commands/math/commands.ts) | 复合数学命令 |
| [math/LatexCommandInput.ts](file:///workspace/src/commands/math/LatexCommandInput.ts) | LaTeX 命令输入处理 |

### 4. 样式模块 (src/css/)

| 样式文件 | 职责描述 |
|---------|---------|
| [main.less](file:///workspace/src/css/main.less) | 主样式入口 |
| [editable.less](file:///workspace/src/css/editable.less) | 可编辑区域样式 |
| [math.less](file:///workspace/src/css/math.less) | 数学公式样式 |
| [textarea.less](file:///workspace/src/css/textarea.less) | 文本区域样式 |
| [selections.less](file:///workspace/src/css/selections.less) | 选区样式 |
| [font.less](file:///workspace/src/css/font.less) | 字体定义 |

## 核心类与函数说明

### 1. 核心基类

#### `NodeBase` (tree.ts)
数学公式编辑树的基础节点类。

**主要属性**:
- `[L]`, `[R]`: 左右节点引用（双向链表）
- `parent`: 父节点引用
- `ends`: 子节点端点
- `_el`: DOM 元素引用

**主要方法**:
- `adopt(parent, leftward, rightward)`: 节点收养（加入树）
- `disown()`: 节点脱离树
- `createLeftOf(cursor)`: 在光标左侧创建节点
- `eachChild(yield_)`: 遍历子节点
- `html()`: 渲染为 DOM
- `latex()`: 导出为 LaTeX

#### `ControllerBase` (controller.ts)
编辑器控制器基类。

**主要属性**:
- `cursor`: 编辑器光标
- `root`: 根节点
- `container`: 容器 DOM 元素
- `options`: 配置选项
- `editable`: 是否可编辑

**主要方法**:
- `handle(name, dir)`: 处理事件
- `notify(event)`: 通知监听器
- `setAriaLabel()`: 设置 ARIA 标签
- `exportMathSpeak()`: 导出 MathSpeak

#### `AbstractMathQuill` (publicapi.ts)
所有 MathQuill API 类的基类。

**主要方法**:
- `latex([latex])`: 获取或设置 LaTeX 内容
- `text()`: 获取纯文本
- `html()`: 获取 HTML
- `reflow()`: 重新布局
- `config(opts)`: 配置选项

#### `EditableField` (publicapi.ts)
可编辑字段的基类（继承自 `AbstractMathQuill`）。

**主要方法**:
- `focus()`: 获得焦点
- `blur()`: 失去焦点
- `write(latex)`: 写入 LaTeX
- `cmd(cmd)`: 插入命令
- `select()`: 全选
- `keystroke(keys)`: 触发键盘事件
- `typedText(text)`: 输入文本

### 2. 公共 API 函数

#### `MathQuill.getInterface(version)`
获取指定版本的 MathQuill 接口。

**参数**:
- `version`: 接口版本 (1, 2, 或 3)

**返回值**: MathQuill 接口对象

#### `MQ.StaticMath(el, [config])`
创建一个静态数学显示区域。

**参数**:
- `el`: HTML 元素
- `config`: 可选配置对象

**返回值**: StaticMath 实例

#### `MQ.MathField(el, [config])`
创建一个可编辑的数学输入区域。

**参数**:
- `el`: HTML 元素
- `config`: 可选配置对象

**返回值**: MathField 实例

#### `MQ.InnerMathField(el, [config])`
创建一个内部数学字段（用于嵌套场景）。

### 3. MathField 实例方法

| 方法 | 描述 |
|------|------|
| `latex([latex])` | 获取或设置 LaTeX 内容 |
| `text()` | 获取纯文本内容 |
| `write(latex)` | 在光标位置写入 LaTeX |
| `cmd(cmd)` | 插入 LaTeX 命令 |
| `select()` | 选中所有内容 |
| `clearSelection()` | 清除选择 |
| `moveToLeftEnd()` | 移动光标到左端 |
| `moveToRightEnd()` | 移动光标到右端 |
| `keystroke(keys)` | 模拟键盘输入 |
| `typedText(text)` | 模拟文本输入 |
| `focus()` | 聚焦 |
| `blur()` | 失焦 |
| `config(opts)` | 更新配置 |
| `reflow()` | 重新计算布局 |

## 配置选项

### Options 类选项 (publicapi.ts)

| 选项 | 类型 | 描述 |
|------|------|------|
| `restrictMismatchedBrackets` | boolean | 限制不匹配的括号 |
| `typingSlashCreatesNewFraction` | boolean | 输入 '/' 创建新分数 |
| `charsThatBreakOutOfSupSub` | string | 可跳出上下标的字符 |
| `sumStartsWithNEquals` | boolean | 求和符号默认从 n= 开始 |
| `autoSubscriptNumerals` | boolean | 数字自动下标 |
| `supSubsRequireOperand` | boolean | 上下标需要操作数 |
| `spaceBehavesLikeTab` | boolean | 空格行为像 Tab |
| `typingAsteriskWritesTimesSymbol` | boolean | 输入 '*' 写乘号 |
| `typingSlashWritesDivisionSymbol` | boolean | 输入 '/' 写除号 |
| `typingPercentWritesPercentOf` | boolean | 输入 '%' 写百分比 |
| `resetCursorOnBlur` | boolean | 失焦时重置光标 |
| `leftRightIntoCmdGoes` | 'up' \| 'down' | 左右方向进入命令的行为 |
| `enableDigitGrouping` | boolean | 启用数字分组 |
| `handlers` | object | 事件处理器 |
| `autoCommands` | AutoDict | 自动命令 |
| `autoOperatorNames` | AutoDict | 自动操作符名称 |
| `autoParenthesizedFunctions` | AutoDict | 自动加括号的函数 |
| `quietEmptyDelimiters` | object | 安静的空分隔符 |
| `maxDepth` | number | 最大嵌套深度 |
| `disableCopyPaste` | boolean | 禁用复制粘贴 |
| `statelessClipboard` | boolean | 无状态剪贴板 |
| `disableAutoSubstitutionInSubscripts` | boolean | 在下标中禁用自动替换 |

### 事件处理 (handlers)

| 事件 | 描述 |
|------|------|
| `edit` | 内容编辑时触发 |
| `enter` | 按下 Enter 时触发 |
| `upOutOf` | 向上出界时触发 |
| `downOutOf` | 向下出界时触发 |
| `moveOutOf` | 移动出界时触发 |
| `deleteOutOf` | 删除出界时触发 |
| `selectOutOf` | 选择出界时触发 |
| `focus` | 获得焦点时触发 |
| `blur` | 失去焦点时触发 |

## 依赖关系

### 开发依赖 (package.json)

```json
{
  "devDependencies": {
    "@types/mocha": "^5.2.7",
    "husky": "^7.0.4",
    "less": ">=1.5.1 <3.0.0",
    "lint-staged": "^12.3.1",
    "mocha": ">=2.4.1",
    "prettier": "^2.5.1",
    "typescript": "^4.5.2",
    "uglify-js": "2.x"
  }
}
```

### 运行时依赖
MathQuill 没有运行时 npm 依赖，是一个纯前端库。接口版本 1 和 2 需要 jQuery 1.5.2+。

## 构建与运行

### 项目结构

```
/workspace/
├── src/                    # 源代码
│   ├── commands/           # 命令定义
│   ├── css/                # Less 样式
│   ├── fonts/              # 字体文件
│   ├── services/           # 服务模块
│   └── *.ts                # 核心 TypeScript 文件
├── test/                   # 测试文件
│   ├── unit/               # 单元测试
│   └── support/            # 测试支持
├── script/                 # 构建脚本
├── docs/                   # 文档
└── build/                  # 构建输出
```

### 构建命令

根据 [Makefile](file:///workspace/Makefile)：

```bash
# 完整构建（压缩版）
make all

# 基础版本（无高级符号）
make basic

# 开发版本（未压缩）
make dev

# 仅构建 JS
make js

# 仅压缩 JS
make uglify

# 仅构建 CSS
make css

# 复制字体
make font

# 清理构建产物
make clean

# 代码格式化
make prettify-all
```

### 开发与测试

```bash
# 启动测试服务器
make server

# 运行类型检查
make lint

# 构建测试文件
make test
```

然后在浏览器中打开：
- `test/unit.html` - 运行单元测试
- `test/visual.html` - 视觉测试
- `test/basic.html` - 基础测试
- `benchmark/*.html` - 性能基准测试

## TypeScript 配置

项目使用 TypeScript 进行开发，主要配置 ([tsconfig.json](file:///workspace/tsconfig.json))：

```json
{
  "compilerOptions": {
    "target": "ES5",
    "lib": ["ES5", "ScriptHost", "DOM", "ES2015.Collection"],
    "strict": true,
    "noImplicitAny": true,
    "noImplicitThis": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "strictNullChecks": true
  }
}
```

## 快速开始

### 基本使用示例

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="build/mathquill.css">
  <script src="build/mathquill.min.js"></script>
</head>
<body>
  <span id="math-field"></span>

  <script>
    const MQ = MathQuill.getInterface(3);
    const mathField = MQ.MathField(document.getElementById('math-field'), {
      handlers: {
        edit: function() {
          console.log('Content changed:', mathField.latex());
        }
      }
    });
    
    // 设置内容
    mathField.latex('\\frac{1}{\\sqrt{2}}');
    
    // 获取内容
    console.log(mathField.latex());
  </script>
</body>
</html>
```

### 使用 StaticMath（只读显示）

```javascript
const MQ = MathQuill.getInterface(3);
const staticMath = MQ.StaticMath(document.getElementById('static-math'));
staticMath.latex('e^{i\\pi} + 1 = 0');
```

## 构建文件说明

构建后在 `build/` 目录生成以下文件：

| 文件 | 描述 |
|------|------|
| `mathquill.js` | 完整版本，未压缩 |
| `mathquill.min.js` | 完整版本，压缩 |
| `mathquill-basic.js` | 基础版本（无高级符号），未压缩 |
| `mathquill-basic.min.js` | 基础版本，压缩 |
| `mathquill.css` / `mathquill-basic.css` | 对应版本的样式 |
| `fonts/` | 字体文件 |

## 更多资源

- 官方文档：[http://docs.mathquill.com](http://docs.mathquill.com)
- GitHub 仓库：[https://github.com/mathquill/mathquill](https://github.com/mathquill/mathquill)
- 代码行为规范：[Code_of_Conduct.md](file:///workspace/docs/Code_of_Conduct.md)
- 贡献指南：[Contributing.md](file:///workspace/docs/Contributing.md)
