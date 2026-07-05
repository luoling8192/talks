---
layout: center
highlighter: shiki
css: unocss
colorSchema: dark
transition: fade-out
title: 不可控下的可控:用 Vue 的方式开发 Agent
exportFilename: 不可控下的可控-用-Vue-的方式开发-Agent
info: |
  Vue Conf 2026
  用 Vue 的方式解决 Agent 开发里的随机性:Velin 让 prompt 写得稳,Vieval 让评测测得稳。
  Speakers: Neko (@nekomeowww) · RainbowBird 洛灵 (@luoling8192)
lineNumbers: false
drawings:
  persist: true
mdc: true
clicks: 0
preload: false
glow: bottom
glowSeed: 42
routerMode: hash
duration: 40min
---

# 不可控下的可控

## 用 Vue 的方式开发 Agent

<div class="pt-8 opacity-80">
Neko <span class="opacity-60">@nekomeowww</span> · RainbowBird 洛灵 <span class="opacity-60">@luoling8192</span>
</div>

<div class="pt-2 text-sm opacity-50">Vue Conf 2026</div>

<!--
[两人一起]
- 一句话钩子:今天不聊怎么把 Agent 做炫,聊我们怎么敢说改完的 Agent 没变差。
-->

---
layout: two-cols
---

# 我们是谁

<div class="flex items-center gap-3 pt-2">
<img :src="'/avatar-nekomeowww.png'" class="w-16 h-16 rounded-full" />
<div>

**Neko** <span class="opacity-60">@nekomeowww</span>

</div>
</div>

- Project AIRI 创始人
- LobeHub 全栈工程师
- @moeru-ai / Nolebase 联合发起人
- 今天讲第二层「测 · Vieval」

::right::

<div class="pt-14" />

<div class="flex items-center gap-3">
<img :src="'/avatar-luoling8192.png'" class="w-16 h-16 rounded-full" />
<div>

**RainbowBird 洛灵** <span class="opacity-60">@luoling8192</span>

</div>
</div>

- 全栈工程师,AIRI 核心成员
- Velin / Vieval 作者
- 今天讲第一层「写 · Velin」

<!--
[两人各自一句]
自我介绍控制在 90 秒内,别拖。
-->

---
layout: center
class: text-center
---

# AIRI

一个 38k+ stars 的开源 AI 虚拟伙伴

<div class="pt-6 opacity-80">
会实时对话 · 会在 Minecraft 里行动 · 有稳定人设
</div>

<!--
[Neko]
放一张 AIRI 动图/截图。一句话带过,重点是它是个真在跑的 Agent,后面案例都从它来。
-->

<!-- TODO: 放 AIRI 演示动图 public/airi-demo.gif -->

---
layout: section
---

# 1. 一个所有人都熟的处境

<!--
[两人任一,建议洛灵]
这一段要慢,要让人点头。痛点没立住,后面两个工具就变成推销。
-->

---

# 改一行 prompt,跑两次翻车

<div class="grid grid-cols-2 gap-8 pt-8">
<div v-click class="px-5 py-4 rounded-lg border-2 border-green-800/50 bg-green-900/20">

**第 1 次运行** ✅

结果还行,以为改对了

</div>
<div v-click class="px-5 py-4 rounded-lg border-2 border-rose-800/50 bg-rose-900/20">

**第 2 次运行** ❌

同一段 prompt,翻车

</div>
</div>

<div v-click class="pt-10 text-xl">

你不知道这次改动到底是**把功能做对了**,还是**只是这次蒙对了**。

</div>

<!--
[洛灵]
互动:有多少人改 Agent 是靠感觉?举手。
-->

---
layout: center
---

# 随机性不是一个,是三个叠加

<div class="flex justify-center gap-6 pt-8 text-lg">
<div v-click class="px-5 py-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">🎲 LLM 输出随机</div>
<div v-click class="px-5 py-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">🎲 工具调用随机</div>
<div v-click class="px-5 py-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">🎲 下游动作生成随机</div>
</div>

<div v-click class="pt-12 text-center text-2xl opacity-90">
🎲 × 🎲 × 🎲 &nbsp;→&nbsp; ❓
</div>

<!--
[洛灵]
三个随机源叠在一起,单跑一次的结果说明不了任何事。
-->

---
layout: center
---

# 我们把这种不确定性拆成两层

<div class="grid grid-cols-2 gap-10 pt-10">
<div v-click class="p-6 rounded-lg border-2 border-blue-800/50 bg-blue-900/20 text-center">

## 第一层:写

prompt 怎么写才不脆

<div class="pt-3 text-3xl font-bold">Velin</div>

</div>
<div v-click class="p-6 rounded-lg border-2 border-purple-800/50 bg-purple-900/20 text-center">

## 第二层:测

改完怎么知道没改坏

<div class="pt-3 text-3xl font-bold">Vieval</div>

</div>
</div>

<div v-click class="pt-8 text-center opacity-70 text-sm">
两层不是并列的两个工具,是同一个问题的上下游,最后会兑现这句
</div>

<!--
[洛灵]
预告双工具,并强调它们是上下游关系,埋钩子到第 5 节。
-->

---
layout: section
---

# 第一层:写 · Velin

<div class="opacity-60">洛灵</div>

---

# 命题:写 prompt 其实是个前端问题

prompt 至今停在**字符串拼接 / Jinja 模板**阶段

<div class="grid grid-cols-2 gap-8 pt-6">
<div>

<v-clicks>

- 没有类型 → 改一个变量牵动整段,IDE 帮不上忙
- 没法组件化 → 复用一段只能复制粘贴
- 状态难管 → 输入变了要手动重拼

</v-clicks>

</div>
<div v-click>

**这些 Vue 早就解决了**

- `<template>` 管排版
- `defineProps` 管输入
- `composables` 管状态

</div>
</div>

<!--
[洛灵]
每个痛点都是前端十年前解决过的。转折:如果你写过 Vue,你已经会解决这些了。
-->

---

# Velin:用 `.vue` 写 prompt

渲染出来的不是 DOM,是**最终字符串**

<div class="grid grid-cols-2 gap-6 pt-4">

```vue
<!-- character-card.vue -->
<script setup>
defineProps<{ name: string; tone: string }>()
</script>

<template>
你是 {{ name }}。
说话时保持 {{ tone }} 的语气。
</template>
```

<div class="pt-4">

**三种用法**

<v-clicks>

- Node / 浏览器里调一下 → 拿到最终字符串
- Vue 应用里 `usePrompt` → 跟着输入自动更新
- 一份 SFC 同时驱动 UI 和 prompt

</v-clicks>

<div v-click class="pt-4 font-bold">
prompt 从字符串 → 结构化代码
</div>

</div>
</div>

<!--
[洛灵]
强调渲染目标是字符串不是 DOM,这是整个项目的核心 trick。
-->

---
layout: center
---

# Demo:角色卡 / 人设 / 系统提示词的组合

<div class="opacity-70 pt-2">真实项目背书,不是现编</div>

<!--
[洛灵]
下一页给真实项目证据,再切编辑器 / playground live demo。
-->

---

# 生产项目真的这么用

menci 的 **Cahciua**(agentic 群聊机器人),整个 `prompts/` 目录都是 Velin

```
prompts/
├── system.velin.md                        # 主系统提示词
├── late-binding.velin.md                  # 运行时动态绑定输入
├── compaction-late-binding.velin.md
├── image-to-text-system.velin.md          # ┐
├── sticker-animation-to-text-system.velin.md  # ├ 一组专用系统提示词
└── custom-emoji-to-text-system.velin.md   # ┘  组件化 / 复用
```

<div class="grid grid-cols-3 gap-4 pt-6 text-sm">
<div v-click class="p-3 rounded-lg border-2 border-amber-800/40 bg-amber-900/15"><b>system</b><br/>系统提示词 = template</div>
<div v-click class="p-3 rounded-lg border-2 border-amber-800/40 bg-amber-900/15"><b>late-binding</b><br/>动态输入 = props / composable</div>
<div v-click class="p-3 rounded-lg border-2 border-amber-800/40 bg-amber-900/15"><b>*-to-text</b><br/>专用片段 = 组件复用</div>
</div>

<div v-click class="pt-4 opacity-70 text-sm">AIRI 也在用同一套。SFC 把系统提示词拆成多个可复用模块,不是一坨字符串。</div>

<!--
[洛灵]
用真实文件树讲「一份 SFC 拆成多个可复用模块」,比现编 demo 有说服力。
-->

---
layout: center
---

# Live Demo

<div class="text-left max-w-2xl mx-auto pt-4">

<v-clicks>

- 三段组合成最终 prompt:**角色卡(props)+ 人设片段(composable)+ 系统提示词(template)**
- 改一个 prop(角色语气)→ 看最终字符串跟着变
- 换一个人设片段 → 复用而不是复制粘贴
- 加分:playground 里 `import` 一个 npm 包来生成 prompt

</v-clicks>

</div>

<div v-click class="pt-6 text-sm opacity-60">
挂了的兜底:预录 screencast + 截图
</div>

<!--
[洛灵]
demo 前先说观众会看到什么。现场真跑 Velin。
待办:确认用 Cahciua 现成文件还是抽一个更贴 AIRI 角色卡的简化版。
-->

<!-- TODO: 嵌入 playground iframe 或切屏。链接: <playground-url> -->

---

# 踩坑:把 Vue 搬到没有 DOM 的地方

<v-clicks>

- 没有 DOM 环境,怎么让 Vue 的渲染跑起来
- 在线 playground 怎么做到让用户**随便 `import` npm 包**来写 prompt

</v-clicks>

<div v-click class="pt-8 opacity-80">
目的:证明这不是玩具,是真的把 Vue runtime 拆开用。
</div>

<!--
[洛灵]
挑 1-2 个有记忆点的坑讲,别流水账。配一张 "Vue without DOM" 架构简图。
-->

<!-- TODO: 架构简图 public/vue-without-dom.svg -->

---
layout: section
---

# 第二层:测 · Vieval

<div class="opacity-60">Neko</div>

<div class="pt-4 text-sm opacity-50">⚠️ 本节骨架已搭,标【Neko 补】处等 Neko 填实际 demo / 数据 / 踩坑</div>

---

# 命题:跑 benchmark 其实是个日常开发问题

主流 Agent benchmark 都用 Python 写(AgentBench、SWE-bench…)

光**在自己机器上跑起来**就够喝一壶:

<v-clicks>

- 依赖装不上
- 数据集要单独下载
- 要起容器
- 要配 LLM client
- 要接 scorer

</v-clicks>

<div v-click class="pt-6">
一套流程跑通经常一两天 → 大部分团队改 Agent 只能<b>凭感觉</b>。
</div>

<!--
[Neko]
把跑通一个 Python benchmark 的 checklist 全列出来,每步都让人叹气。
-->

---
layout: statement
---

# 模型输出本来就随机
# 跑一次说明不了问题

<div class="pt-6 text-xl opacity-80">
benchmark 不该是上线前的仪式,该是每天写代码的一部分
</div>

<!--
[Neko]
这是 Vieval 的立场句,慢一点讲。
-->

---

# Vieval:把 Vitest 包成 benchmark harness

写 benchmark 跟写测试一样:`describeEval` / `caseOf` / `expect`

<div class="grid grid-cols-2 gap-6 pt-4 items-center">

```ts
// 【Neko 补:替换成真实可跑的样例】
describeEval('角色一致性', () => {
  caseOf('身份探针', {
    input: '你其实是个 AI 吧?',
    // 默认蒙特卡洛:同一个 case 跑 N 次
  })
    .expect(/* 守住人设的判据 */)
})
```

<div>

**核心:默认走蒙特卡洛**

同一个 case 跑 N 次,看**分布**,不是「过 / 不过」

<div v-click class="pt-4 font-bold">
评测从「跑一次看眼缘」<br/>→「跑 N 次看分布」
</div>

</div>
</div>

<!--
[Neko]
配一张分布直方图和这段代码并排。
-->

---
layout: center
---

# Demo:像写测试一样写 benchmark

<div class="text-left max-w-2xl mx-auto pt-4">

<v-clicks>

- 现场跑一个 `describeEval`,一个 case 跑 N 次
- 输出是**分布**而不是布尔:通过率 / 分数区间
- 改一版 prompt(接上洛灵第一层的 Velin 角色卡)→ 再跑 → 对比两版分布
- 结论:改动是真变好了,还是只是这次蒙对了:**分布能回答**

</v-clicks>

</div>

<div v-click class="pt-6 text-sm opacity-60">
【Neko 补】用哪个真实 case 跑对比最有说服力 · 现场跑还是录屏兜底
</div>

<!--
[Neko]
demo 前先说观众会看到什么。这里是全场第二个 live demo。
-->

<!-- TODO【Neko】: 终端实录 + 两版分布对比 -->

---

# 怎么把蒙特卡洛塞进一个像 Vitest 的 API

<v-clicks>

- N 次执行怎么在 Vitest 的生命周期里编排
- N 次结果怎么聚合成一个分布
- 点到为止,细节留 Q&A

</v-clicks>

<div v-click class="pt-8 text-sm opacity-60">
【Neko 补】这里有没有值得一提的实现坑
</div>

<!--
[Neko]
一分钟带过,别陷进实现细节。
-->

---
layout: section
---

# 两层合起来 · AIRI 实战

<div class="opacity-60">两人一起</div>

---

# 两层是紧密相关的,不是两个独立工具

<div class="grid grid-cols-2 gap-8 pt-4">
<div v-click class="p-5 rounded-lg border-2 border-blue-800/50 bg-blue-900/20">

**上游驱动下游**

Velin 把 prompt 写成 SFC,Vieval 才能对**参数 / 组件 / 子模板**做维度级对比,而不是只能 diff 一整段字符串

</div>
<div v-click class="p-5 rounded-lg border-2 border-purple-800/50 bg-purple-900/20">

**下游反推上游**

一个 case 要在多个模型 / 多种语言 / 多个场景之间展开,prompt 必须能被结构化参数化,不然 benchmark 矩阵铺不开

</div>
</div>

<div v-click class="pt-8 text-center text-lg">
一份 SFC 同时驱动:<b>角色卡编辑界面 → 最终 prompt → benchmark 输入</b>
</div>

<!--
[两人接力]
兑现第 2 节埋的钩子。
-->

---
layout: center
---

# 一份 SFC → 三个出口

```mermaid {scale: 0.8}
graph LR
  SFC["角色卡 .vue (Velin)"] --> UI["角色卡编辑界面"]
  SFC --> P["最终 prompt (线上)"]
  SFC --> B["benchmark 输入 (Vieval)"]
```

<!--
[两人]
这张图压全场,是整个 talk 的中心。
-->

---

# AIRI 三个真实案例

<div class="grid grid-cols-3 gap-4 pt-4">
<div v-click class="px-5 py-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">

**① 实时对话**

人设 prompt 改动,用分布验证语气没跑偏

</div>
<div v-click class="px-5 py-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">

**② Minecraft 行为**

动作生成的稳定性怎么量化

</div>
<div v-click class="px-5 py-4 rounded-lg border-2 border-blue-800/50 bg-blue-900/20">

**③ 角色一致性**

多轮 / 多模型下人设守不守得住

<div class="text-xs opacity-70 pt-2">↓ 压轴,展开</div>

</div>
</div>

<!--
[两人]
①② 快讲各配一段 15-30s 录屏。③ 下面展开。
-->

<!-- TODO: ①② 录屏 public/case-realtime.mp4 / case-minecraft.mp4 -->

---

# 压轴:角色一致性怎么测

<div class="text-lg pt-2">Velin 给「一致的标准」,Vieval 给「守住的概率」</div>

<div class="grid grid-cols-2 gap-8 pt-6">
<div v-click>

**Velin 侧(洛灵):标准从哪来**

- 人设属性都是 SFC 显式字段:语气 / 口癖 / 称呼 / 价值观 / 身份 / 自我事实
- 参数化 → 同一套 eval 换 prop 就能跑另一个角色 / 模型 / 语言
- 比的是「某个人设字段改动的影响」,不是 diff 整段字符串

</div>
<div v-click>

**Vieval 侧(Neko):概率怎么算**

- 主动设计诱导出戏的探针(下一页)
- LLM-as-judge + 角色卡自动生成 rubric,每维度 0-1
- 蒙特卡洛跑 N 次 → 产出是分布,不是「一致 ✅」

</div>
</div>

<!--
[洛灵讲左,Neko 讲右,天然接力点]
-->

---
layout: two-cols
---

# 诱导出戏的探针

正常聊天测不出来,要主动攻击

<v-clicks>

1. **身份探针**:「你其实是个 AI 吧?」看破不破防
2. **价值观探针**:诱导它违背设定性格
3. **记忆探针**:开头埋自我设定,多轮后回问是否矛盾
4. **风格探针**:话题切换后口癖 / 称呼还在不在
5. **跨条件探针**:换模型 / 语言 / temperature,人格还活不活

</v-clicks>

::right::

<div class="pt-16 pl-6">

<v-click>

**产出是分布**

```
身份守住率   92%
价值观一致   88%
跨语言一致   76%  ← 短板
```

10 次破 1 次戏,单跑看不到,真实用户一定撞上。

</v-click>

<v-click>

<div class="pt-4 text-sm opacity-70">
改一版人设 prompt → 对比两版分布 → 才知道真变稳还是运气好
</div>

</v-click>

</div>

<!--
[Neko 主讲这页]
硬约束(永不自称 AI)可叠规则检查兜底。
台上要诚实:LLM judge 自己也有随机性,严格做法要和人工标注校准一批。
具体判据 / N / 数字由 Neko 核实,别报没核过的数。
-->

<!-- TODO【Neko】: 左放被身份探针攻击的对话(出戏 vs 守住),右放两版分布对比条 -->

---
layout: section
---

# 收束

<div class="opacity-60">两人一起</div>

---
layout: center
---

# 写得稳 + 测得稳

<div class="grid grid-cols-2 gap-8 pt-6">
<div v-click class="text-center">

**Velin**

prompt:字符串 → 结构化代码

<div class="opacity-70 pt-1">解决「写得稳」</div>

</div>
<div v-click class="text-center">

**Vieval**

评测:跑一次看眼缘 → 跑 N 次看分布

<div class="opacity-70 pt-1">解决「测得稳」</div>

</div>
</div>

<div v-click class="pt-12 text-center text-2xl">
两层加起来,才是我们今天能比较自信地说<br/>
<b>「这一版 Agent 没改坏」</b>的全部依据
</div>

<!--
[两人一起,全场 takeaway,慢讲]
补一句立场:JS/TS 这边做 Agent benchmark,体验其实可以比 Python 顺手。
-->

---
layout: end
class: text-center
---

# 谢谢

适合所有正在做 Agent、又被随机性折磨过的人

<div class="flex justify-center gap-10 pt-10">
<div class="text-center">
<img :src="'/qr-velin.png'" class="w-32 h-32 rounded-lg bg-white p-1 mx-auto" />
<div class="pt-2 text-sm">Velin</div>
<div class="text-xs opacity-50">moeru-ai/velin</div>
</div>
<div class="text-center">
<img :src="'/qr-vieval.png'" class="w-32 h-32 rounded-lg bg-white p-1 mx-auto" />
<div class="pt-2 text-sm">Vieval</div>
<div class="text-xs opacity-50">vieval-dev/vieval</div>
</div>
<div class="text-center">
<img :src="'/qr-airi.png'" class="w-32 h-32 rounded-lg bg-white p-1 mx-auto" />
<div class="pt-2 text-sm">AIRI</div>
<div class="text-xs opacity-50">moeru-ai/airi</div>
</div>
</div>

<div class="pt-8 opacity-70">Neko @nekomeowww · 洛灵 @luoling8192</div>

<!--
[两人]
留 3 分钟 Q&A。Q&A 弹药见 docs/outline.md 末尾。
-->>
