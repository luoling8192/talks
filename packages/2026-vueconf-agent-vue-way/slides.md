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
defaults:
  layout: center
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

# 2025 年,大家不再说 Prompt Engineering 了

<div class="pt-4 space-y-4">

<div v-click class="flex items-baseline gap-4">
<div class="w-28 shrink-0 opacity-50 font-mono text-sm">2022-23</div>
<div><b>Prompt Engineering</b>:和 ChatGPT 斗智斗勇,一句「你是一个专家」定生死</div>
</div>

<div v-click class="flex items-baseline gap-4">
<div class="w-28 shrink-0 opacity-50 font-mono text-sm">2023-24</div>
<div><b>RAG</b>:prompt 里开始塞检索来的知识,「写 prompt」变成「组装 prompt」</div>
</div>

<div v-click class="flex items-baseline gap-4">
<div class="w-28 shrink-0 opacity-50 font-mono text-sm">2025.06</div>
<div>Shopify CEO Tobi Lütke:比起 prompt engineering,<b>context engineering</b> 这个词更准<br/>
<span class="opacity-70">Karpathy +1:「往 context window 里填入恰到好处信息的精细艺术与科学」</span></div>
</div>

<div v-click class="flex items-baseline gap-4">
<div class="w-28 shrink-0 opacity-50 font-mono text-sm">2025.09</div>
<div>Anthropic 发《Effective context engineering for AI agents》:<b>context 是有限资源</b></div>
</div>

</div>

<!--
[洛灵]
讲 Velin 前先把「写 prompt」这件事放到更大的背景里。
来源:
- Tobi Lütke 2025 年 6 月的推文(Karpathy 是在 +1 他):"the art of providing all the context for the task to be plausibly solvable by the LLM"
- Karpathy 2025-06-25: "+1 for context engineering over prompt engineering... the delicate art and science of filling the context window with just the right information for the next step" (x.com/karpathy/status/1937902205765607626)
- Anthropic 2025-09-29: anthropic.com/engineering/effective-context-engineering-for-ai-agents
-->

---

# 为什么需要它:prompt 只是 context 的一小块

<img :src="'/ce-anthropic-2.png'" class="rounded-lg h-86 mx-auto" />

<div v-click class="pt-3 text-center">

context window 是<b>有限资源</b>:塞得越多,模型记得越差(context rot)

</div>

<!--
[洛灵]
图出自 Anthropic《Effective context engineering for AI agents》。
左边:单轮问答时代,system prompt + user message 就完了,所以那时叫 prompt engineering。
右边:Agent 时代,工具定义、记忆文件、检索文档、历史消息都要进 context window,而且每一步循环都要重新「策展」(curation)。
context rot:needle-in-a-haystack 实验表明 token 越多,模型从 context 里准确回忆的能力越差。所以不是塞得越多越好,是要在每一步挑出信号最高的最小集合。
-->

---

# 拆解:顶级 Agent 都在怎么管 context

<div class="grid grid-cols-3 gap-4 pt-4 text-sm">

<div v-click class="p-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">

**Codex**(OpenAI)

- `AGENTS.md` 分层拼接:<br/>全局 → repo → 子目录,按序 concat,越近越优先
- context 超阈值自动 compaction,压缩后继续跑

</div>

<div v-click class="p-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">

**Hermes**(Nous Research)

- system prompt 三层组装:<br/>Stable(身份 / 工具 / skills)<br/>→ Context(`AGENTS.md`)<br/>→ Volatile(记忆 / 用户画像)
- 50% / 85% 双层压缩

</div>

<div v-click class="p-4 rounded-lg border-2 border-amber-800/40 bg-amber-900/15">

**OpenClaw**

- 一切皆 markdown:<br/>`SOUL.md` 人格 / `USER.md` 用户 / `MEMORY.md` + 每日日志
- 醒来先把文件读一遍,再开始干活

</div>

</div>

<div v-click class="pt-6 text-center opacity-80">
手法各不相同。但注意看它们的<b>载体</b>……
</div>

<!--
[洛灵]
三个 2025-2026 最有代表性的 agent:
- Codex:AGENTS.md 从全局到子目录 root-to-leaf 拼接,文件越靠近当前目录越后拼、优先级越高
- Hermes(NousResearch/hermes-agent):prompt assembly 分 Stable / Context / Volatile 三层,方便 prompt caching;ContextCompressor 50% 触发,session hygiene 85% 兜底
- OpenClaw(Peter Steinberger):所有认知状态都是磁盘上的 markdown 文件(SOUL.md / USER.md / MEMORY.md / memory/YYYY-MM-DD.md),每次醒来先读文件;配了 embedding provider 时也有 memory_search 混合检索,所以台上别说「它不用 RAG」
-->

---

# 共同观察:载体全是 markdown + 字符串拼接

<div class="pt-2">

<v-clicks>

- 分层、组装、记忆,落到实现全是:**读文件 → 按顺序 concat → 模板替换**
- 没有类型:少传一个变量、拼错一个顺序,跑起来才知道
- 没有组件:复用靠复制文件
- 没有响应式:输入变了,手动重拼

</v-clicks>

</div>

<div v-click class="pt-8 text-center text-xl">

context 的组装,本质是个<b>渲染问题</b><br/>
<span class="opacity-70 text-base">而渲染,是前端最熟的事</span>

</div>

<!--
[洛灵]
这一页是从「业界现状」转向「我们的方案」的桥。
最顶级的 agent 也没有更好的工具,不是他们不想要,是这个生态位一直空着。
「渲染问题」三个字是钩子,直接接下一页我们自己的翻车代码。
-->

---

# 我们自己的真实代码,先给大家看看

AIRI Telegram bot 的 `read-message.ts`(旧版,一字未改)

```ts {*|3-5|8-14|10,12,14|15-19}{maxHeight:'340px'}
return {
  break: true,
  result: ''
    + 'You choose to read the messages from the group (perhaps you are already engaging the topics in the group).'
    + 'Imaging you are using Telegram app on the mobile phone, and you are reading the messages from the group chat.'
    + '\n'
    + 'Previous 30 messages (including what you said):\n'
    + `${lastNMessagesOneliner || 'No messages'}`
    + '\n'
    + 'All the messages you requested to read:\n'
    + `${unreadHistoryMessageOneliner || 'No messages'}`
    + '\n'
    + 'Relevant chat messages may help you recall the memories:\n'
    + `${relevantChatMessagesOneliner || 'No relevant messages'}`
    + '\n'
    + 'Feel free to ignore by just sending an empty array within a object with key "messages" (i.e.'
    + '{ "messages": [] }).'
    + 'If you would like to participate, send me an array of messages (i.e. { "messages": [] }) you would '
    + 'like to send without telling you willing to participate.'
    + '\n'
    + 'Choose your action.',
}
```

<!--
[洛灵]
逐条 click 讲痛点:
1. 这段 prompt 埋在一个 100 行的函数最底部,上面是 embedding、检索、日志,想看 prompt 全貌得在业务代码里刨
2. 数据全靠模板字符串插进去,fallback `|| 'No messages'` 手写在拼接里
3. 仔细看第 4-5 行:两句话之间没有空格没有换行,拼出来直接粘在一起。这个 bug 在生产上跑了很久,没人发现,因为没人能"预览"这段 prompt
4. 改一句话要小心翼翼数引号、数 \n
真实链接:moeru-ai/airi services/telegram-bot(git 历史 1c5c6fb 之前)
-->

---

# 这些痛,前端十年前都解决过

<div class="grid grid-cols-2 gap-8 pt-6">
<div>

<v-clicks>

- 字符串拼排版 → 拼错没人知道
- 没有类型 → 少传一个变量,运行时才炸
- 没法组件化 → 人设片段到处复制粘贴
- 输入变了 → 手动重拼一遍

</v-clicks>

</div>
<div v-click>

**Vue 的答案**

- `<template>` 管排版
- `defineProps` 管输入
- 组件 `import` 管复用
- 响应式管更新

</div>
</div>

<div v-click class="pt-8 text-xl text-center">

UI = f(state) 我们写了十年,<br/>那 **prompt = f(context)** 为什么还在手拼字符串?

</div>

<!--
[洛灵]
转折页:痛点和 Vue 能力一一对应。最后一句是整节的题眼,慢讲。
-->

---

# 所以我们做了 Velin:同一段 prompt 搬进去之后

````md magic-move {at:1}
```ts
// read-message.ts(旧版):prompt 埋在业务代码里
result: ''
  + 'You choose to read the messages from the group...'
  + '\n'
  + 'Previous 30 messages (including what you said):\n'
  + `${lastNMessagesOneliner || 'No messages'}`
  + '\n'
  + 'All the messages you requested to read:\n'
  + `${unreadHistoryMessageOneliner || 'No messages'}`
  + '\n'
  + 'Relevant chat messages may help you recall the memories:\n'
  + `${relevantChatMessagesOneliner || 'No relevant messages'}`
```

```vue
<!-- action-read-messages.velin.md:prompt 是一个独立文件 -->
<script setup lang="ts">
const props = defineProps<{
  lastMessages?: string
  unreadHistoryMessages?: string
  relevantChatMessages?: string
}>()
</script>

You choose to read the messages from the group...

Previous 30 messages (including what you said):
{{ props.lastMessages || 'No messages' }}

All the messages you requested to read:
{{ props.unreadHistoryMessages || 'No messages' }}

Relevant chat messages may help you recall the memories:
{{ props.relevantChatMessages || 'No relevant messages' }}
```

```ts
// 调用侧:业务代码里只剩一个有类型的函数调用
result: await actionReadMessages({
  lastMessages: lastNMessagesOneliner,
  unreadHistoryMessages: unreadHistoryMessageOneliner,
  relevantChatMessages: relevantChatMessagesOneliner,
})
```
````

<!--
[洛灵]
shiki magic-move,三步:
1. 起点:刚才那坨拼接
2. 变成 .velin.md:排版就是 markdown 本身,输入是 defineProps,typo 编译期报错
3. 业务代码里只剩一个类型安全的函数调用,prompt 和逻辑彻底分离
这三段都是 AIRI 仓库里的真实代码(现在跑在生产上的就是第 2、3 步)。
-->

---

# Velin:用 Vue SFC / Markdown 写 prompt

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

# 从一句话开始,渐进式长成 Agent prompt

<div class="text-sm opacity-70 pb-2">和 Vue 一样:用多少,拿多少</div>

````md magic-move {at:1}
```md
你是一个 Telegram 群聊里的虚拟角色。
保持温柔的语气,用中文回复。
```

```vue
<script setup lang="ts">
defineProps<{ name: string, tone: string }>()
</script>

你是 {{ name }},一个 Telegram 群聊里的虚拟角色。
保持{{ tone }}的语气,用中文回复。
```

```vue
<script setup lang="ts">
defineProps<{ name: string, tone: string, unreadCount: number }>()
</script>

你是 {{ name }},一个 Telegram 群聊里的虚拟角色。
保持{{ tone }}的语气,用中文回复。

<template v-if="unreadCount > 0">
你有 {{ unreadCount }} 条未读消息,先读完再决定要不要说话。
</template>
<template v-else>
群里现在没有新消息,你可以主动发起话题。
</template>
```

```vue
<script setup lang="ts">
import PersonaCard from './persona-card.velin.md'
import ReplyFormat from './reply-format.velin.md'

defineProps<{ name: string, tone: string, unreadCount: number }>()
</script>

<PersonaCard :name="name" :tone="tone" />

<template v-if="unreadCount > 0">
你有 {{ unreadCount }} 条未读消息,先读完再决定要不要说话。
</template>

<ReplyFormat />
```

```ts
// 在 Vue 应用里:prompt 变成响应式的
const { prompt } = usePrompt(ReadMessages, {
  name,        // ref:角色改名,prompt 跟着变
  tone,        // ref:界面上调语气,prompt 跟着变
  unreadCount, // ref:新消息进来,prompt 自动重渲染
})
```
````

<div class="pt-3 text-sm opacity-70">

① 纯文本<span v-click="1"> → ② 变量:`defineProps`</span><span v-click="2"> → ③ 逻辑:`v-if`</span><span v-click="3"> → ④ 复用:组件</span><span v-click="4"> → ⑤ 响应式:`usePrompt`</span>

</div>

<!--
[洛灵]
渐进式是这页的关键词,和 Vue 的渐进式框架定位呼应:
① 一段纯 markdown 也是合法的 velin prompt
② 需要变量了,加 defineProps,有类型
③ 需要分支了,v-if / v-else,不再是三元表达式套字符串
④ 需要复用了,人设片段抽成组件 import
⑤ 放进 Vue 应用,输入一变 prompt 自动重渲染
每一步都只为当下的需要付出,这就是「用 Vue 的方式」。
-->

---

# Velin Playground

<div class="text-sm opacity-70 pb-3">左边写 SFC(能 `import` npm 包)· 中间实时渲染出 prompt · 右边 props 面板直接改输入</div>

<img :src="'/velin-playground-crop.png'" class="rounded-lg border border-white/10 shadow-lg" />

<!--
[洛灵]
Velin Playground 截图:左边写 SFC(import 了 @vueuse/core 的 useCounter),中间实时渲染出的 prompt,右边 props 面板直接改输入,改了立刻重渲染。
velin.dev 当前不可用,现场用截图 / 本地 playground 演示。
-->

---

# 生产项目真的这么用

<div class="grid grid-cols-2 gap-6 pt-2">
<div>

**AIRI** · Telegram bot 的 `prompts/`

```
prompts/
├── personality-v1.velin.md        # 人设
├── system-ticking-v1.velin.md     # 心跳系统提示词
├── action-gen.velin.md            # 动作生成
├── action-read-messages.velin.md  # 读消息(刚才那个)
└── message-split-v1.velin.md      # 消息切分
```

</div>
<div>

**Cahciua**(menci 的群聊机器人)

```
prompts/
├── system.velin.md
├── late-binding.velin.md
├── compaction-late-binding.velin.md
├── image-to-text-system.velin.md
├── sticker-animation-to-text-system.velin.md
└── custom-emoji-to-text-system.velin.md
```

</div>
</div>

<div class="grid grid-cols-3 gap-4 pt-5 text-sm">
<div v-click class="p-3 rounded-lg border-2 border-amber-800/40 bg-amber-900/15"><b>system</b><br/>系统提示词 = template</div>
<div v-click class="p-3 rounded-lg border-2 border-amber-800/40 bg-amber-900/15"><b>late-binding</b><br/>动态输入 = props / composable</div>
<div v-click class="p-3 rounded-lg border-2 border-amber-800/40 bg-amber-900/15"><b>*-to-text</b><br/>专用片段 = 组件复用</div>
</div>

<!--
[洛灵]
两个真实项目的 prompts/ 目录并排:AIRI 和 Cahciua。系统提示词被拆成多个可复用模块,不是一坨字符串。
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
挂了的兜底:预录 screencast + 上一页截图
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
-->
