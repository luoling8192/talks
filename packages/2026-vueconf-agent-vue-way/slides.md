---
layout: center
highlighter: shiki
css: unocss
colorSchema: dark
transition: fade-out
title: 不可控下的可控：用 Vue 的方式开发 Agent
exportFilename: 不可控下的可控-用-Vue-的方式开发-Agent
info: |
  Vue Conf 2026
  Speakers: RainbowBird 洛灵 (@luoling8192) · Neko (@nekomeowww)
lineNumbers: false
drawings:
  persist: true
mdc: true
clicks: 0
preload: false
glow: bottom
glowOpacity: 0.4
glowSeed: 233
routerMode: hash
duration: 40min
defaults:
  layout: default
---
<!-- slide:A1 -->

<div :class="['flex items-center justify-center flex-col']">
  <div :class="['opacity-50', 'translate-y--15 scale-95']">
    <ConceptReel />
  </div>

  <div :class="['flex flex-col items-center justify-center gap-4']">
    <div :class="['text-white/30 text-xl']">Taming uncertainty in Agent development</div>
    <div :class="['m-0 mt-1 text-white text-6xl leading-none']">不可控下的可控</div>
    <div :class="['mt-1 text-white/82 text-2xl']">用 Vue 的方式开发 Agent</div>
  </div>
</div>

<!--
[两人一起]
- 一句话钩子：今天不聊怎么把 Agent 做炫，聊我们怎么敢说改完的 Agent 没变差。
-->

---
layout: center
class: px-24!
glow: full
glowSeed: 205
clicks: 2
---
<!-- slide:A2 -->

<div :class="['grid grid-cols-2 gap-28 items-start']">
  <article v-click :class="['flex flex-col items-center text-center']">
    <img :src="'/avatar-nekomeowww.png'" alt="Neko" :class="['w-50 h-50 mb-4 object-cover rounded-full']" />
    <h2 :class="['m-0 text-white text-3xl leading-tight tracking-0']">Neko</h2>
    <div :class="['mt-2 text-white/68 text-sm']">Project AIRI 创始人</div>
    <div
      :class="[
        'mt-3 flex items-center gap-2',
        'text-white/78 text-sm font-mono underline decoration-dashed decoration-white/45 underline-offset-3',
      ]"
    >
      <span :class="['i-mdi-github']" /> nekomeowww
    </div>
  </article>

  <article v-click :class="['flex flex-col items-center text-center']">
    <img :src="'/avatar-luoling8192.png'" alt="RainbowBird 洛灵" :class="['w-50 h-50 mb-4 object-cover rounded-full']" />
    <h2 :class="['m-0 text-white text-3xl leading-tight tracking-0']">RainbowBird 洛灵</h2>
    <div :class="['mt-2 text-white/68 text-sm']">AIRI 核心成员 · Velin 作者</div>
    <div
      :class="[
        'mt-3 flex items-center gap-2',
        'text-white/78 text-sm font-mono underline decoration-dashed decoration-white/45 underline-offset-3',
      ]"
    >
      <span :class="['i-mdi-github']" /> luoling8192
    </div>
  </article>
</div>

<!--
[两人各自一句]
自我介绍控制在 90 秒内，别拖。
-->

---
layout: center
class: px-28! text-left! place-content-stretch!
glow: center
glowSeed: 318
---
<!-- slide:A3 -->

<div :class="['grid w-full h-full grid-cols-[5fr_6fr] gap-16 items-center']">
  <div :class="['grid place-items-center text-white/72 text-14rem']">
    <img :src="'/airi-logo.svg'" alt="AIRI logo" :class="['w-60 h-60 object-cover rounded-15']" />
  </div>

  <div :class="['flex flex-col justify-center']">
    <div :class="['text-white/30 text-base tracking-normal']">The agent we build for real</div>
    <h1 :class="['m-0 mt-1 text-white text-7xl leading-none tracking-tight']">AIRI</h1>
    <div :class="['mt-3 text-white/78 text-xl']">一个开源的 AI 虚拟伙伴</div>
    <div :class="['mt-4 text-white/42 text-sm']">实时对话 / Minecraft 行动 / 稳定人设</div>
  </div>
</div>

<!--
[Neko] AIRI 是我们所在团队开发的真实 Agent。这里仅交代团队背景，后面不把 AIRI 当作贯穿案例。
-->

---
layout: section
---
<!-- slide:A4 -->

# 编排 · Velin

<div class="opacity-50 text-base">洛灵</div>

---
class: p0
glow: bottom
---
<!-- slide:B1 -->
<div class="grid grid-cols-2 gap-4 h-full">
  <div ma flex="~ col gap-2 items-center">
    <img :src="'/ce-anthropic-2.png'" alt="Anthropic 的 Agent Context 构成示意图" w-80 />
  </div>
  <div border="l main" h-full py10 flex="~ col gap-8 justify-center">
    <div flex="~ gap-2" relative v-click>
      <div i-mdi-message-processing-outline text-blue-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Prompt Engineering</div><div op50>调整提示词的措辞与结构</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mdi-database-search-outline text-lime-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>RAG</div><div op50>检索结果开始进入 Prompt</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mdi-layers-triple-outline text-amber-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Context Engineering</div><div op50>工具、记忆与历史消息共同组成 Context</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mdi-filter-cog-outline text-purple-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Agent Harness</div><div op50>Context、工具与反馈过程一起被组织</div></div>
    </div>
  </div>
</div>

<!--
[洛灵]
- Tobi Lütke：https://x.com/tobi/status/1935533422589399127
- Karpathy：https://x.com/karpathy/status/1937902205765607626
- Anthropic：https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
-->

---
class: flex flex-col
clicks: 8
---
<!-- slide:B2 -->
# Agent Context 从来不只有 Prompt
<ContextSources :clicks="$clicks" />

---
layout: default
---
<!-- slide:B3 -->
# 这些内容，最后仍然要被组织成消息

```ts {*|3-5|8-14|8,11,14|15-19}{maxHeight:'340px'}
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

<div v-click class="mt-4 text-center text-white/55">文件可以复用，组合仍然依赖字符串。</div>

<!--
[洛灵]
这段 Prompt 直接嵌在业务代码中。动态内容通过变量和 fallback 写进字符串。相邻句子缺少空格时，最终消息会直接粘连。把 Skill 拆成文件可以复用内容，但最终组合仍然由字符串拼接完成。
-->

---
class: flex flex-col
glow: right
glowOpacity: 0.28
---
<!-- slide:B4 -->
# Vue 已经有一套组织动态内容的方式

<div class="grid gap-2 mt-5">
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-format-text-variant-outline text-xl" />字符串排版</div>
    <span class="i-mdi-arrow-right-thin text-white/26 text-2xl" />
    <code>template</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-shield-check-outline text-xl" />输入变量</div>
    <span class="i-mdi-arrow-right-thin text-white/26 text-2xl" />
    <code>defineProps</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-content-copy text-xl" />Skill / 片段复用</div>
    <span class="i-mdi-arrow-right-thin text-white/26 text-2xl" />
    <code>component / import</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-source-branch text-xl" />条件输入</div>
    <span class="i-mdi-arrow-right-thin text-white/26 text-2xl" />
    <code>v-if</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-refresh-auto text-xl" />Context 变化</div>
    <span class="i-mdi-arrow-right-thin text-white/26 text-2xl" />
    <code>reactivity</code>
  </div>
</div>

<div v-click class="mt-auto pb-6 text-center text-white/55 font-mono">prompt = f(context)</div>

<!--
[洛灵]
这里对应的是 Vue 已有的模板、输入、复用、条件和响应式更新能力。Context 作为输入，最终 Prompt 是渲染结果。
-->

---
layout: default
class: flex flex-col
---
<!-- slide:B5 -->
# 把 Context 写成 Vue 组件

<div class="mt-auto text-xl opacity-60 pb-3">字符串 → 独立组件 → 有类型的调用</div>

````md magic-move {at:1}
```ts
// read-message.ts（旧版）:prompt 埋在业务代码里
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

```velin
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
// 调用侧：业务代码里只剩一个有类型的函数调用
result: await actionReadMessages({
  lastMessages: lastNMessagesOneliner,
  unreadHistoryMessages: unreadHistoryMessageOneliner,
  relevantChatMessages: relevantChatMessagesOneliner,
})
```
````

<!--
[洛灵]
三步依次是业务代码里的字符串、独立的 .velin.md 组件，以及调用侧有类型的函数参数。三个 Props 分别对应最近消息、未读消息和相关历史消息。
-->

---
layout: default
class: flex flex-col
---
<!-- slide:B6 -->
# Skill 也可以是组件

<div class="flex-1" />

````md magic-move {at:1}
```velin
<script setup lang="ts">
import Persona from './persona.velin.md'
</script>

<Persona />
```

```velin
<script setup lang="ts">
import Persona from './persona.velin.md'
import ActionReadMessages from './action-read-messages.velin.md'
</script>

<Persona />
<ActionReadMessages />
```

```velin
<script setup lang="ts">
import Persona from './persona.velin.md'
import ActionReadMessages from './action-read-messages.velin.md'
import ReplyFormat from './reply-format.velin.md'
</script>

<Persona />
<ActionReadMessages />
<ReplyFormat />
```
````

<!--
[洛灵]
Persona、ActionReadMessages 和 ReplyFormat 分别保存在独立组件中。组合它们时使用现有的 import 和组件调用语法。
-->

---
clicks: 3
---
<!-- slide:B7 -->
# 改 Props，最终 Context 立即更新

<div class="text-sm opacity-50 pb-3">左侧编写组件，中间查看最终 Prompt，右侧修改 Props。</div>

<div class="relative">
  <img :src="'/velin-playground-crop.png'" alt="Velin Playground 的源码、Prompt 与 Props 三栏界面" class="rounded-lg" />
  <div v-mark="{ at: 1, type: 'box', color: '#60a5fa' }" class="absolute left-[4.8%] top-[1.5%] h-[96%] w-[36.5%]">
    <span v-click="1" class="absolute left-2 top-2 rounded-xl bg-blue-500/85 px-3 py-1 text-xs">source</span>
  </div>
  <div v-mark="{ at: 2, type: 'box', color: '#34d399' }" class="absolute left-[43.4%] top-[1.5%] h-[38%] w-[31%]">
    <span v-click="2" class="absolute left-2 top-2 rounded-xl bg-emerald-500/85 px-3 py-1 text-xs">result</span>
  </div>
  <div v-mark="{ at: 3, type: 'box', color: '#c084fc' }" class="absolute left-[75.2%] top-[1.5%] h-[35%] w-[23.5%]">
    <span v-click="3" class="absolute left-2 top-2 rounded-xl bg-purple-500/85 px-3 py-1 text-xs">props</span>
  </div>
</div>

<!--
[洛灵]
截图依次标出组件源码、渲染结果和 Props 面板。修改右侧 Props 后，中间的最终 Prompt 会重新渲染。
-->

---
layout: default
class: flex flex-col
---
<!-- slide:B8 -->
# 生产项目真的这么用

<div class="mt-6 pb-2 text-white/70">
  Cahciua ·
  <a href="https://github.com/Menci/Cahciua" class="text-white/70 underline decoration-dashed underline-offset-3">github.com/Menci/Cahciua</a>
  · <code>prompts/</code>
</div>

```
prompts/
├── system.velin.md
├── late-binding.velin.md
├── compaction-late-binding.velin.md
├── image-to-text-system.velin.md
├── sticker-animation-to-text-system.velin.md
└── custom-emoji-to-text-system.velin.md
```

<div class="mt-auto grid grid-cols-3 gap-4 pb-6 text-sm">
  <div v-click class="p-4 rounded-xl bg-green-500/10">
    <div class="text-green-300 font-mono">system</div>
    <div class="opacity-70 pt-1">组织系统提示词</div>
  </div>
  <div v-click class="p-4 rounded-xl bg-blue-500/10">
    <div class="text-blue-300 font-mono">late-binding</div>
    <div class="opacity-70 pt-1">接收运行时输入</div>
  </div>
  <div v-click class="p-4 rounded-xl bg-purple-500/10">
    <div class="text-purple-300 font-mono">*-to-text</div>
    <div class="opacity-70 pt-1">把不同输入转换成文本片段</div>
  </div>
</div>

<!--
[洛灵]
目录中的文件按职责拆分：system 组织系统提示词，late-binding 接收运行时输入，*-to-text 负责把图片、贴纸动画和自定义表情转换成文本片段。
Source: https://github.com/Menci/Cahciua
-->

---
layout: default
---
<!-- slide:B9 -->
# Prompt 已经准备好了

````md magic-move {at:1}
```ts
import SystemPrompt from './system-prompt.velin.md'
import { renderComponent } from '@velin-dev/core-vue/render-node'

const systemPrompt = await renderComponent(SystemPrompt, {})
```

```ts
import SystemPrompt from './system-prompt.velin.md'
import { renderComponent } from '@velin-dev/core-vue/render-node'
import { generateText } from '@xsai/generate-text'
import { message } from '@xsai/utils-chat'
import { baseURL, apiKey, model } from './client'

const systemPrompt = await renderComponent(SystemPrompt, {})

await generateText({
  baseURL,
  apiKey,
  model,
  messages: [message.system(systemPrompt)],
})
```

```ts
import SystemPrompt from './system-prompt.velin.md'
import { renderComponent } from '@velin-dev/core-vue/render-node'
import { generateText } from '@xsai/generate-text'
import { rawTool } from '@xsai/tool'
import { message } from '@xsai/utils-chat'
import { shellTool } from './tools/shell'
import { baseURL, apiKey, model } from './client'

const systemPrompt = await renderComponent(SystemPrompt, {})

await generateText({
  baseURL,
  apiKey,
  model,
  messages: [message.system(systemPrompt)],
  tools: [rawTool(shellTool)],
})
```

```ts
import SystemPrompt from './system-prompt.velin.md'
import { renderComponent } from '@velin-dev/core-vue/render-node'
import { generateText } from '@xsai/generate-text'
import { rawTool } from '@xsai/tool'
import { message } from '@xsai/utils-chat'
import { shellTool } from './tools/shell'
import { stepCountAtLeast } from '@xsai/generate-text/shared-chat'
import { baseURL, apiKey, model } from './client'

const systemPrompt = await renderComponent(SystemPrompt, {})

await generateText({
  baseURL,
  apiKey,
  model,
  messages: [message.system(systemPrompt)],
  tools: [rawTool(shellTool)],
  stopWhen: stepCountAtLeast(20),
})
```
````

<!--
[Neko]
Velin 把 Prompt 渲染成 system message。xsAI 的 generateText 处理 Agent Loop。加入工具和停止条件后，Agent 可以开始执行。
-->

---
layout: default
class: flex flex-col
clicks: 4
---
<!-- slide:C1 -->
# Agent 开始行动

<div class="mt-8 text-sm text-white/45">B9 的 messages、model 与 tools，开始形成一次循环</div>

<div class="mt-24 flex items-center justify-center gap-3 font-mono text-lg">
  <div v-click="1" class="flex items-center gap-2 text-blue-300">
    <span class="i-ph-brain text-3xl" />
    <span>model</span>
  </div>
  <span v-click="2" class="i-ph-arrow-right text-white/30" />
  <div v-click="2" class="flex items-center gap-2 text-yellow-300">
    <span class="i-ph-wrench text-3xl" />
    <span>tool call</span>
  </div>
  <span v-click="3" class="i-ph-arrow-right text-white/30" />
  <div v-click="3" class="flex items-center gap-2 text-green-300">
    <span class="i-ph-terminal-window text-3xl" />
    <span>tool result</span>
  </div>
  <span v-click="4" class="i-ph-arrow-right text-white/30" />
  <div v-click="4" class="flex items-center gap-3">
    <span class="text-blue-300">model</span>
    <span class="i-ph-arrow-right text-white/30" />
    <span class="text-purple-300">answer</span>
  </div>
</div>

<div v-click="4" class="mt-auto pb-6 text-center text-white/55">
  工具结果回到 messages，模型再决定继续行动，还是给出答案。
</div>

<!--
[Neko]
Prompt 进入 runtime 后，模型选择工具，Harness 执行工具并把结果放回 messages，模型再继续。同一个任务可能选择不同工具，也可能停在不同的位置。
-->

---
layout: default
clicks: 3
---
<!-- slide:C2 -->
# 同一个任务，重复运行以后

<AgentSamplingLab :clicks="$clicks" />

<!--
[Neko]
先看少量运行，再逐步增加到 10、50 和 200 次。结果增多以后，才会看到一个逐渐稳定的分布。
-->

---
layout: default
class: py-10 flex flex-col
clicks: 6
---
<!-- slide:C3 -->

<div flex>
  <div flex-1>
    <h1 mb="0!">蒙特卡罗方法</h1>
    <span text="sm white/50 nowrap">从重复抽样中观察整体结果</span>
  </div>
  <div flex items-center text-4xl>
    <div i-ph:dice-five mr-2 />
    <span font-normal>Monte Carlo</span>
  </div>
</div>

<div v-click="1" class="mt-14">

Wikipedia:

> Monte Carlo methods “<span v-mark="{ at: 2, color: 'rgb(144, 200, 255)', type: 'underline' }">rely on repeated random sampling</span> to obtain numerical results.”<sup><a href="https://en.wikipedia.org/wiki/Monte_Carlo_method">[1]</a></sup>

</div>

<div v-click="3" class="mt-12 text-xl leading-10 text-white/75">
  放到刚才的 Agent 上，就是<span v-mark="{ at: 4, color: 'rgb(144, 200, 255)', type: 'underline' }">重复运行</span>同一个任务，<span v-mark="{ at: 5, color: 'rgb(144, 200, 255)', type: 'underline' }">记录结果</span>，再用这些样本<span v-mark="{ at: 6, color: 'rgb(144, 200, 255)', type: 'underline' }">估计整体规律</span>。
</div>

<div class="mt-auto pb-2 text-xs text-white/45">
  <a href="https://en.wikipedia.org/wiki/Monte_Carlo_method">[1] Monte Carlo method — Wikipedia</a>
</div>

<!--
[Neko]
这里只借用蒙特卡罗方法最朴素的直觉：重复运行、记录结果、观察整体规律。不展开公式或指标。
-->

---
layout: default
clicks: 7
---
<!-- slide:D1 -->
# 不同 Benchmark 测量不同能力

<div class="grid grid-cols-[1.5fr_1fr] gap-10 pt-3 h-94">
  <div class="relative min-h-0">
    <img
      v-click="1"
      :src="'/benchmarks/qwen3.5-397b-a17b-benchmarks.png'"
      alt="Qwen3.5 模型卡中的 Benchmark 表格"
      class="absolute inset-0 m-auto max-h-82 max-w-full shadow-xl transition-all duration-400"
      :class="$clicks > 1 ? 'scale-95 -translate-x-4 opacity-25' : 'opacity-100'"
    >
    <img
      v-click="2"
      :src="'/benchmarks/seed2.0-model-card-benchmarks.png'"
      alt="Seed2.0 模型卡中的 Benchmark 表格"
      class="absolute inset-0 m-auto max-h-82 max-w-full shadow-xl transition-all duration-400"
      :class="$clicks > 2 ? 'scale-97 translate-x-3 opacity-30' : 'opacity-100'"
    >
    <img
      v-click="3"
      :src="'/benchmarks/deepseek-v3.2-report-benchmarks.png'"
      alt="DeepSeek-V3.2 技术报告中的 Benchmark 表格"
      class="absolute inset-0 m-auto max-h-82 max-w-full shadow-xl"
    >
  </div>

  <div class="border-l border-white/15 flex flex-col gap-7 justify-center">
    <div v-click="4" class="flex items-center gap-3 -ml-2">
      <span class="h-4 w-4 rounded-full bg-blue-300" />
      <span class="text-xl">知识与推理</span>
    </div>
    <div v-click="5" class="flex items-center gap-3 -ml-2">
      <span class="h-4 w-4 rounded-full bg-green-300" />
      <span class="text-xl">代码</span>
    </div>
    <div v-click="6" class="flex items-center gap-3 -ml-2">
      <span class="h-4 w-4 rounded-full bg-yellow-300" />
      <span class="text-xl">指令遵循</span>
    </div>
    <div v-click="7" class="flex items-center gap-3 -ml-2">
      <span class="h-4 w-4 rounded-full bg-purple-300" />
      <span class="text-xl">Agent 与工具使用</span>
    </div>
  </div>
</div>

<!--
[Neko]
这些正式材料用不同 Benchmark 观察不同能力。这里不解释各个 Benchmark 的名字，也不比较不同报告中的分数。
-->

---
layout: default
class: flex flex-col
clicks: 4
---
<!-- slide:D2 -->
# 准备输入，运行目标，检查结果

<div class="mt-28 flex items-center justify-center gap-8 text-2xl">
  <div v-click="1" class="flex items-center gap-3">
    <span class="i-ph-file-arrow-up text-4xl text-blue-300" />
    <span>准备输入</span>
  </div>
  <span v-click="2" class="i-ph-arrow-right text-white/30" />
  <div v-click="2" class="flex items-center gap-3">
    <span class="i-ph-play-circle text-4xl text-green-300" />
    <span>运行目标</span>
  </div>
  <span v-click="3" class="i-ph-arrow-right text-white/30" />
  <div v-click="3" class="flex items-center gap-3">
    <span class="i-ph-check-circle text-4xl text-yellow-300" />
    <span>检查结果</span>
  </div>
</div>

<div v-click="4" class="mt-auto pb-6 text-center text-4xl text-purple-200">
  这已经是一个 Benchmark。
</div>

<!--
[Neko]
Benchmark 听起来复杂，但最小结构就是准备输入、运行目标、检查结果。接下来只需要让这三步可重复。
-->

---
layout: default
class: py-10 flex flex-col
glow: right
clicks: 6
---
<!-- slide:D3 -->
# MCPMark

<span>真实 MCP 环境中的 Agent Benchmark</span>

<div class="mt-10 grid grid-cols-[24rem_1fr] gap-12">
  <div v-click="1">
    <img
      :src="'/mcpmark/mcpmark-overview.png'"
      alt="MCPMark 项目概览"
      class="w-full shadow-xl"
    >
    <a href="https://github.com/eval-sys/mcpmark" class="mt-3 flex items-center justify-center gap-2 text-sm text-white/60 no-underline">
      <span class="i-ri:github-fill" />
      <span>eval-sys/mcpmark</span>
    </a>
  </div>

  <div class="flex flex-col justify-center gap-4 text-xl">
    <div v-click="2" class="flex items-center gap-3">
      <span class="i-carbon:chevron-up text-green-300" />
      <span><span class="text-green-300">127</span> 个任务</span>
    </div>
    <div v-click="3" class="flex items-center gap-3">
      <span class="i-carbon:chevron-up text-green-300" />
      <span><span class="text-blue-300">38</span> 个初始状态</span>
    </div>
    <div v-click="4" class="flex items-center gap-3">
      <span class="i-carbon:chevron-up text-green-300" />
      <span><span class="text-yellow-300">5</span> 类 MCP 环境</span>
    </div>
    <div v-click="5" class="flex items-center gap-3">
      <span class="i-carbon:chevron-up text-green-300" />
      <span>程序化检查最终环境状态</span>
    </div>
  </div>
</div>

<div v-click="6" class="mt-auto pb-6 flex items-center gap-3 text-sm text-white/55">
  <span class="i-ph-users-three text-green-300" />
  <span>共同第一作者 · 维护开发者 · ICLR 2026 Poster</span>
  <a href="https://arxiv.org/abs/2509.24002" class="text-white/45 no-underline">arXiv:2509.24002</a>
</div>

<!--
[Neko]
MCPMark 把任务放进五类真实 MCP 环境，并用程序检查最终环境状态。这里列出的数字和身份来自项目与论文，只作为实际构建 Benchmark 的经验背景。
-->

---
layout: default
class: flex flex-col
clicks: 4
---
<!-- slide:D4 -->
# MCPMark 出现在哪里

<div class="mt-16 flex-1 border-l border-white/15">
  <div v-click="1" class="relative pl-8 pb-14">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-green-300" />
    <div class="grid grid-cols-[9rem_1fr] gap-5 items-baseline">
      <div class="text-xl">Qwen</div>
      <div>
        <div class="text-lg">Qwen3.5-397B-A17B Model Card <sup><a href="https://huggingface.co/Qwen/Qwen3.5-397B-A17B#benchmark-results" class="text-white/45 no-underline">[1]</a></sup></div>
        <div class="mt-2 text-white/55">官方 Benchmark results 列出 <span v-mark="{ at: 2, color: 'rgb(144, 200, 255)', type: 'underline' }">MCPMark</span>。</div>
      </div>
    </div>
  </div>

  <div v-click="3" class="relative pl-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-blue-300" />
    <div class="grid grid-cols-[9rem_1fr] gap-5 items-baseline">
      <div class="text-xl">ByteDance Seed</div>
      <div>
        <div class="text-lg">Seed2.0 Model Card <sup><a href="https://seed.bytedance.com/en/seed2" class="text-white/45 no-underline">[2]</a></sup></div>
        <div class="mt-2 text-white/55">官方模型页面列出 <span v-mark="{ at: 4, color: 'rgb(144, 200, 255)', type: 'underline' }">MCPMark</span> 结果。</div>
      </div>
    </div>
  </div>
</div>

[^1]: [Qwen3.5-397B-A17B Model Card](https://huggingface.co/Qwen/Qwen3.5-397B-A17B#benchmark-results)
[^2]: [Seed2.0 Model Card](https://seed.bytedance.com/en/seed2)

<!--
[Neko]
这里展示的是 Benchmark 被正式材料采用的证据，不代表这些组织与 MCPMark 团队存在合作。不同报告的运行设置不同，分数也不能直接横向比较。
-->

---
class: flex justify-center items-center gap-20 px40 text-xl
---

<!-- slide:E1 -->

<div text-4xl absolute :class="$clicks < 1 ? 'text-white' : 'translate-y--18 scale-40 text-white/30'"
transition duration-500 ease-in-out>
  <span>Benchmark 听起来很复杂</span>
</div>

<div flex flex-col items-center>

<v-clicks>

<div mt-20>

<h1 flex items-center text="6xl!">
  <img :src="'/ecosystem/vieval-logo.png'" alt="Vieval logo" class="mr-4 h-18 w-18" />
  <span>Vieval</span>
</h1>

</div>

<div text-base mt-16 text-white:65>
  <span>像写 TypeScript 测试一样实现 Benchmark</span>
</div>

</v-clicks>

</div>

<!--
[Neko]
Benchmark 的最小形态，就是准备输入、调用已有目标、检查结果。Vieval 把这件事放回 TypeScript 测试的写法里。
-->

---
layout: default
class: flex flex-col
---

<!-- slide:E2 -->

# 调一个函数，检查返回值

<div class="mt-12" />

````md magic-move {at:1}
```ts
import { analyzeEmotion } from './agent'

const result = await analyzeEmotion(
  'I am feeling very happy today!',
)
```

```ts
import { analyzeEmotion } from './agent'
import { expect } from 'vieval'

const result = await analyzeEmotion(
  'I am feeling very happy today!',
)

expect(result).toBeOneOf(['happy', 'sad'])
```

```ts
import { caseOf, describeTask, expect } from 'vieval'
import { analyzeEmotion } from './agent'

describeTask('emotion analysis', () => {
  caseOf('happy message', async () => {
    const result = await analyzeEmotion(
      'I am feeling very happy today!',
    )

    expect(result).toBeOneOf(['happy', 'sad'])
  })
})
```
````

<div v-click="3" class="mt-auto pb-6 text-center text-white/55">
  调一个函数，检查返回值，再把它放进 Task 和 Case。
</div>

<!--
[Neko]
这里把 Agent 当作已有黑盒。Provider 和初始化都不属于 Eval，所以不放在台上。
-->

---
layout: default
---

<!-- slide:E3 -->

# 从文章中提取标题、摘要和关键词

<div class="grid grid-cols-[1.55fr_1fr] gap-5 pt-1">

<div>

````md magic-move {at:1}
```ts
import { extractArticleMetadata } from './agent'

const result = await extractArticleMetadata(article)
```

```ts
import { expect } from 'vieval'
import { extractArticleMetadata } from './agent'

const result = await extractArticleMetadata(article)

expect(typeof result.title).toBe('string')
expect(typeof result.summary).toBe('string')
expect(Array.isArray(result.keywords)).toBe(true)
```

```ts
import { expect } from 'vieval'
import { extractArticleMetadata } from './agent'

const result = await extractArticleMetadata(article)

expect(typeof result.title).toBe('string')
expect(typeof result.summary).toBe('string')
expect(Array.isArray(result.keywords)).toBe(true)
expect(result.title).not.toHaveLength(0)
expect(result.summary).not.toHaveLength(0)
expect(result.keywords).toEqual(
  expect.arrayContaining(['reactivity', 'hydration']),
)
```

```ts
import { expect } from 'vieval'
import { evaluateAssertions, expectRubric } from 'vieval/core/assertions'
import { extractArticleMetadata } from './agent'

const result = await extractArticleMetadata(article)

const [coverage] = await evaluateAssertions([
  expectRubric({
    id: 'summary-coverage',
    minScore: 0.8,
    judge: async ({ text }) => ({
      reason: 'Covers both core changes',
      score: ['reactivity', 'hydration']
        .filter(topic => text.includes(topic)).length / 2,
    }),
  }),
], { text: result.summary })

expect(coverage.score).toScoreRubricGreaterThan(0.8)
```
````

</div>

<aside class="rounded-xl bg-white/6 p-5 text-sm leading-6">
  <div class="mb-3 flex items-center justify-between">
    <span class="text-blue-300">article.txt</span>
    <a href="/vieval/article.txt" class="text-xs text-white/45 no-underline">打开原文 ↗</a>
  </div>
  <p class="text-white/70">
    Vue 3.5 introduced improvements to reactivity, server-side rendering,
    and developer ergonomics. The release reduced memory use in the
    reactivity system and added APIs for controlling hydration.
  </p>
  <div class="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-white/52">
    title: string<br>
    summary: string<br>
    keywords: string[]
  </div>
</aside>

</div>

<div v-click="4" class="mt-2 text-center text-sm text-white/58">
  JSON 能解析，只说明格式合法；字段内容仍然需要检查。
</div>

<!--
[洛灵]
结构、空值和关键词可以用确定性断言。只有摘要是否覆盖原文核心信息，才交给语义评分。
-->

---
layout: default
clicks: 4
---

<!-- slide:E4 -->

# 有引用，不代表引用支持这句话

<div class="mt-6 grid grid-cols-[1.05fr_1fr] gap-8">

```ts
import { research } from './agent'

interface ResearchResult {
  answer: string
  citations: Array<{
    claim: string
    url: string
  }>
}

const result = await research(question)
```

<div class="border-l border-white/15 py-2">
  <div v-click="1" class="relative pl-8 pb-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-green-300" />
    <div class="text-xl">回答非空</div>
    <div class="mt-1 text-sm text-white/45">先确认真的产生了结果</div>
  </div>
  <div v-click="2" class="relative pl-8 pb-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-blue-300" />
    <div class="text-xl">关键结论包含引用</div>
    <div class="mt-1 text-sm text-white/45">claim 与 URL 成对出现</div>
  </div>
  <div v-click="3" class="relative pl-8 pb-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-yellow-300" />
    <div class="text-xl">URL 可以定位到实际来源</div>
    <div class="mt-1 text-sm text-white/45">引用不是无法访问的占位符</div>
  </div>
  <div v-click="4" class="relative pl-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-red-300" />
    <div class="text-xl">来源内容支持对应结论</div>
    <div class="mt-1 text-sm text-white/45">逐对验证 statement–URL</div>
  </div>
</div>

</div>

<div class="mt-5 text-xs text-white/38">
  FACT：statement–URL extraction + source-support verification
  · <a href="https://github.com/Ayanami0730/deep_research_bench" class="text-white/55 no-underline">DeepResearchBench</a>
  · <a href="https://arxiv.org/abs/2506.11763" class="text-white/55 no-underline">paper</a>
</div>

<!--
[Neko]
DeepResearchBench 的 FACT 先抽取 statement–URL，再检查来源是否支持对应 statement。引用数量不能替代引用正确性。
-->

---
layout: default
clicks: 4
---

<!-- slide:E5 -->

# 从一个 Case，组织成一套 Benchmark

<div class="mt-8 grid grid-cols-[1.15fr_0.85fr] items-center gap-10">

<div>
  <div class="mb-3 text-sm text-white/45">组织关系</div>
  <div class="grid gap-2">
    <div v-click="3" data-organization-row class="grid min-h-13 grid-cols-[6rem_1fr] items-center rounded-xl bg-purple-400/7 px-4 py-3">
      <span class="text-sm text-purple-200">Workspace</span>
      <span class="font-mono text-xs text-white/58">agent-benchmarks</span>
    </div>
    <div v-click="2" data-organization-row class="ml-7 grid min-h-13 grid-cols-[6rem_1fr] items-center rounded-xl bg-yellow-400/7 px-4 py-3">
      <span class="text-sm text-yellow-200">Project</span>
      <span class="font-mono text-xs text-white/58">common-agents</span>
    </div>
    <div v-click="1" data-organization-row class="ml-14 grid min-h-13 grid-cols-[6rem_1fr] items-center rounded-xl bg-blue-400/7 px-4 py-3">
      <span class="text-sm text-blue-200">Task</span>
      <span class="font-mono text-xs text-white/58">describeTask('emotion analysis')</span>
    </div>
    <div data-organization-row class="ml-21 grid min-h-13 grid-cols-[6rem_1fr] items-center rounded-xl bg-green-400/9 px-4 py-3">
      <span class="text-sm text-green-200">Case</span>
      <span class="font-mono text-xs text-white/70">caseOf('happy message')</span>
    </div>
  </div>
</div>

<div v-click="4" data-comparison>
  <div class="mb-3 text-sm text-white/45">横向比较</div>
  <div class="rounded-xl bg-white/5 p-5">
    <div class="mb-5 flex items-center gap-3">
      <span class="i-ph-arrows-left-right text-2xl text-teal-300" />
      <div>
        <div class="text-xl text-teal-200">Comparison</div>
        <div class="mt-1 text-xs text-white/42">跨 Project / Workspace</div>
      </div>
    </div>
    <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
      <div class="rounded-xl bg-blue-400/8 p-4">
        <div class="font-mono text-sm">baseline</div>
        <div class="mt-1 text-xs text-white/45">Project A</div>
      </div>
      <span class="i-ph-arrow-right text-xl text-white/30" />
      <div class="rounded-xl bg-purple-400/8 p-4">
        <div class="font-mono text-sm">candidate</div>
        <div class="mt-1 text-xs text-white/45">Project B</div>
      </div>
    </div>
  </div>
</div>

</div>

<!--
[洛灵]
Case 属于 Task，Task 属于 Project，Workspace 用来批量管理相关项目。Comparison 不是更深的一层，它横跨 Project 或 Workspace 比较不同方法。
-->

---
layout: default
clicks: 2
glowSeed: 3949
---

<!-- slide:E6 -->

# 配置增加一个维度，Task 就多展开一组

<div class="mt-8 flex h-88 items-stretch gap-8">

<div class="flex h-full min-w-0 basis-[39%] flex-none flex-col">
  <div class="mb-3 text-sm text-white/45">配置</div>

<div data-matrix-config class="[&_.slidev-code]:text-[0.65rem]! [&_.slidev-code]:leading-4!">

````md magic-move {at:1}
```ts
runMatrix: {}
```

```ts
runMatrix: {
  extend: {
    language: ['English', '中文'],
  },
}
```

```ts
runMatrix: {
  extend: {
    language: ['English', '中文'],
    model: ['gpt-5.6-luna', 'deepseek-v4-pro'],
  },
}
```
````

</div>

  <div data-matrix-legend class="mt-auto rounded-xl bg-white/4 px-4 py-3 text-xs text-white/48">
    <div class="flex items-center gap-3">
      <span class="w-15 text-white/35">Case</span>
      <span class="h-3 w-3 rounded bg-orange-600" />
      <span class="h-3 w-3 rounded bg-amber-600" />
      <span class="h-3 w-3 rounded bg-yellow-600" />
      <span class="h-3 w-3 rounded bg-lime-600" />
      <span class="ml-2 text-white/35">浅 / 深：两个 Task</span>
    </div>
    <div class="mt-3 flex items-center gap-3">
      <span class="w-15 text-white/35">语言</span>
      <span class="h-1.5 w-8 rounded bg-[#fde047]" />
      <span>English</span>
      <span class="h-1.5 w-8 rounded bg-[#fda4af]" />
      <span>中文</span>
    </div>
    <div class="mt-3 grid grid-cols-[3.75rem_1fr] items-center gap-3">
      <span class="text-white/35">模型</span>
      <div class="grid grid-cols-2 gap-2 text-[0.65rem]">
        <span class="flex items-center gap-2 whitespace-nowrap"><span class="h-2.5 w-2.5 rounded-full bg-[#8f7478]" />gpt-5.6-luna</span>
        <span class="flex items-center gap-2 whitespace-nowrap"><span class="h-2.5 w-2.5 rounded-full bg-[#a8789a]" />deepseek-v4-pro</span>
      </div>
    </div>
  </div>
</div>

<div class="flex min-w-0 flex-1 items-stretch">
  <EvalMatrix />
</div>

</div>

<!--
[洛灵]
两个 Task，每个 Task 四个 Case，没有 Matrix 时是 8 次 Case 执行。加入两种语言后变成 16，再加入两个模型后变成 32。左边看配置，右边看 Task 如何被展开和调度。
-->

---
layout: default
---

<!-- slide:E7 -->

# 运行条件和评分条件分别展开

<div class="grid grid-cols-[1.45fr_0.7fr] gap-7 pt-1">

<div>

````md magic-move {at:1}
```ts
export default defineConfig({
  projects: [{
    runMatrix: {
      extend: {
        model: ['small', 'large'],
        language: ['zh', 'en'],
        prompt: ['baseline', 'candidate'],
        temperature: [0.2, 0.8],
      },
    },
  }],
})
```

```ts
export default defineConfig({
  projects: [{
    runMatrix: {
      extend: {
        model: ['small', 'large'],
        language: ['zh', 'en'],
        prompt: ['baseline', 'candidate'],
        temperature: [0.2, 0.8],
      },
    },
    evalMatrix: {
      extend: {
        rubric: ['strict', 'lenient'],
        rubricModel: ['judge-mini', 'judge-large'],
      },
    },
  }],
})
```
````

</div>

<div class="flex flex-col justify-center gap-6">
  <div class="border-l-2 border-green-300 pl-5">
    <div class="text-xl text-green-300">runMatrix</div>
    <div class="mt-2 text-white/60">Agent 怎样运行</div>
    <div class="mt-2 text-xs text-white/38">model · language · Prompt · parameters</div>
  </div>
  <div v-click class="border-l-2 border-blue-300 pl-5">
    <div class="text-xl text-blue-300">evalMatrix</div>
    <div class="mt-2 text-white/60">结果怎样评分</div>
    <div class="mt-2 text-xs text-white/38">rubric · judge model</div>
  </div>
</div>

</div>

<!--
[洛灵]
Matrix 的轴是开放的键值集合。runMatrix 记录运行条件；evalMatrix 把 rubric 和 rubricModel 这类评分条件独立展开。
-->

---
layout: default
class: flex flex-col
clicks: 4
---

<!-- slide:E8 -->

# 格式合法，只完成了第一步

<div class="mt-8 divide-y divide-white/10 border-y border-white/12 font-mono text-sm">
  <div v-click="1" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <code>{}</code>
    <span class="font-sans text-white/68">→ 格式合法，字段缺失</span>
    <code class="text-green-300">expect(...).toHaveProperty()</code>
  </div>
  <div v-click="2" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <code>{ "title": "" }</code>
    <span class="font-sans text-white/68">→ 字段存在，内容为空</span>
    <code class="text-blue-300">toSatisfyStructuredOutput()</code>
  </div>
  <div v-click="3" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <code>tool: search({ query: "" })</code>
    <span class="font-sans text-white/68">→ 工具正确，参数无效</span>
    <code class="text-yellow-300">toSatisfyToolCallArgs()</code>
  </div>
  <div v-click="4" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <span class="font-sans">完整结构 + 正确内容</span>
    <span class="font-sans text-white/68">→ 任务完成</span>
    <code class="text-red-300">toScoreRubricGreaterThan()</code>
  </div>
</div>

<div class="mt-auto grid grid-cols-[2.15fr_1.1fr] gap-5 px-4 pb-6 text-xs text-white/35">
  <div>输入 / 输出证据</div>
  <div>对应检查机制</div>
</div>

<!--
[洛灵]
Matcher 不是要背的目录。它们只是把不同证据写成同样熟悉的 expect：字段、结构、工具参数，以及需要语义判断的内容。
-->

---
layout: default
clicks: 3
---

<!-- slide:E9 -->

# 运行起来

<div class="relative mx-auto mt-1 h-[25rem] w-[44.44rem] max-w-[92%]">
  <img
    :src="'/vieval/research-result.png'"
    alt="Vieval 运行结果与 JSON artifacts"
    class="h-full w-full object-contain"
  />

  <div v-click="1" class="absolute left-[6%] top-[11%] h-[8%] w-[71%] rounded-xl border-2 border-green-300/85">
    <div class="absolute -top-7 left-0 rounded-xl bg-green-300 px-3 py-1 text-xs text-black">Project 与运行命令</div>
  </div>

  <div v-click="2" class="absolute left-[8%] top-[30%] h-[20%] w-[36%] rounded-xl border-2 border-blue-300/85">
    <div class="absolute left-2 top-2 rounded-xl bg-blue-300 px-3 py-1 text-xs text-black">passed 1 · reportDirectory</div>
  </div>

  <div v-click="3" class="absolute left-[49%] top-[30%] h-[30%] w-[43%] rounded-xl border-2 border-yellow-300/85">
    <div class="absolute right-2 top-2 rounded-xl bg-yellow-300 px-3 py-1 text-xs text-black">caseName · state · score</div>
  </div>

  <div v-click="3" class="absolute left-[49%] top-[68%] h-[8%] w-[43%] rounded-xl border-2 border-red-300/90">
    <div class="absolute -bottom-7 right-0 rounded-xl bg-red-300 px-3 py-1 text-xs text-black">Matrix · run=default · eval=default</div>
  </div>
</div>

<!--
[Neko]
写完 Eval 后，得到可定位的 Project、Case 结果、分数和报告目录。taskId 中的 run=default::eval=default 保留了这次 Case 所属的 Matrix lineage。
-->

---
layout: default
class: flex flex-col
clicks: 1
---

<!-- slide:F1 -->

# 从 Context 到结果

<div class="mt-22 grid grid-cols-[1fr_auto_1fr] items-center gap-10">
  <div class="border-l-2 border-green-300 pl-6">
    <div class="text-3xl text-green-300">Velin</div>
    <div class="mt-3 text-lg text-white/65">组织和渲染 Context</div>
  </div>

  <div class="i-material-symbols:arrow-forward-rounded text-4xl text-white/30" />

  <div class="border-l-2 border-blue-300 pl-6">
    <div class="text-3xl text-blue-300">Vieval</div>
    <div class="mt-3 text-lg text-white/65">运行和检查 Agent</div>
  </div>
</div>

<div v-click class="mt-auto pb-6 text-center text-xl text-white/75">
  可维护的 Context，可记录的运行条件，可以重复观察和比较的结果。
</div>

<!--
[两人]
Velin 让 Context 可以维护，Vieval 让运行条件和结果可以记录、观察与比较。它们分别解决 Agent 开发链路中的两个具体问题。
-->

---
layout: default
---

<!-- slide:F2 -->

# 我们还在做这些

<MoeruEcosystem />

<!--
[两人]
从 Prompt 编排、Agent 评测到运行时和应用。这些项目都在同一个开源生态中持续开发。
-->

---
layout: center
class: text-center
---

<!-- slide:F3 -->

# 谢谢

<div class="grid grid-cols-3 gap-10 mt-9">
  <div class="rounded-xl border border-white/10 bg-white/4 px-5 py-5">
    <img :src="'/qr-velin.png'" alt="Velin 二维码" class="w-32 h-32 bg-white p-1 mx-auto">
    <div class="mt-3">Velin</div>
    <div class="mt-1 text-xs text-white/45">moeru-ai/velin</div>
  </div>
  <div class="rounded-xl border border-white/10 bg-white/4 px-5 py-5">
    <img :src="'/qr-vieval.png'" alt="Vieval 二维码" class="w-32 h-32 bg-white p-1 mx-auto">
    <div class="mt-3">Vieval</div>
    <div class="mt-1 text-xs text-white/45">vieval-dev/vieval</div>
  </div>
  <div class="rounded-xl border border-white/10 bg-white/4 px-5 py-5">
    <img :src="'/qr-airi.png'" alt="AIRI 二维码" class="w-32 h-32 bg-white p-1 mx-auto">
    <div class="mt-3">AIRI</div>
    <div class="mt-1 text-xs text-white/45">moeru-ai/airi</div>
  </div>
</div>

<div class="mt-8 text-white/60">洛灵 @luoling8192 · Neko @nekomeowww</div>

<!--
[两人]
留 3 分钟 Q&A。Q&A 弹药见 docs/outline.md 末尾。
-->
