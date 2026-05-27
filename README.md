# 广东省考申论模拟答题纸

在线模拟广东省公务员考试申论答题纸，100% 还原真实试卷样式，支持线上作答。

## 功能

- **三题完整结构**：概括归纳题（300格）、综合分析题（500格）、大作文（1000格）
- **真实试卷还原**：红色方格纸、米白纸张底色、密封线、字数标注、页码
- **中文输入支持**：完美适配拼音/五笔等输入法，每格一字，标点单独占格
- **实时字数统计**：每题独立计数，每100字右侧标注
- **分页布局**：第一、二题同页，第三题（大作文）独立一页，打印自动分页
- **光标追踪**：点击格子定位光标，蓝色闪烁指示当前位置

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 |
| 语言 | TypeScript |
| 构建 | Vite 5 |
| 样式 | CSS（无第三方UI库） |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
src/
├── main.tsx                  # 入口
├── App.tsx                   # 根组件
├── index.css                 # 全局样式
└── components/
    ├── ExamSheet.tsx/.css    # 答题卡主容器（双页布局）
    ├── HeaderInfo.tsx/.css   # 顶部信息栏（姓名、准考证号等）
    ├── Instructions.tsx/.css # 注意事项说明
    ├── GridAnswerArea.tsx/.css  # 核心：格子答题区
    ├── GridCell.tsx/.css     # 单个格子（红色边框、光标动画）
    └── Footer.tsx/.css       # 底部（密封线、页码）
```

## 核心实现

采用**隐藏 textarea 捕获输入 + CSS Grid 渲染格子**的方案：

1. 透明 `<textarea>` 覆盖在格子区域上方，接收键盘输入和 IME 组合输入
2. JavaScript 将 textarea 文本按字符拆分，映射到每个 `<GridCell>`
3. CSS Grid 渲染 25 列红色方格，光标位置蓝色闪烁高亮
4. `compositionstart/update/end` 事件处理中文输入法，组合中的拼音以下划线标识

## License

MIT
