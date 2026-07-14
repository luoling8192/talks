# Slide 卡片圆角统一设计

## 目标

将 `packages/2026-vueconf-agent-vue-way/slides.md` 中带有色背景的信息卡片统一为 UnoCSS 的 `rounded-xl`，让整套演示文稿的卡片视觉保持一致。

## 范围

- 已使用 `rounded-2` 或 `rounded-lg` 的信息卡片改为 `rounded-xl`。
- 尚未设置圆角的有色背景信息卡片补充 `rounded-xl`。
- 保留头像、Logo、截图、二维码和代码块现有样式。
- 不修改组件文件或其他演示文稿。

## 实现方式

在每个目标卡片的 `class` 或 `:class` 中显式加入 `rounded-xl`。不增加全局 CSS 选择器或 UnoCSS shortcut，避免圆角规则影响非卡片元素，也让每个卡片的样式在 Markdown 中可以直接识别。

## 验证

1. 静态检查所有有色背景的信息卡片均包含 `rounded-xl`。
2. 静态检查图片、头像、Logo、二维码和代码块的圆角类未被修改。
3. 运行该 Slidev package 的构建命令，确认 Markdown 与 UnoCSS 类可以正常编译。
