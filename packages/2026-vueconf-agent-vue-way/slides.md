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
    <div :class="['text-white/30 text-xl']">在不确定的输出中，建立可验证的开发过程</div>
    <div :class="['m-0 mt-1 text-white text-6xl leading-none']">不可控下的可控</div>
    <div :class="['mt-1 text-white/82 text-2xl']">用 Vue 的方式开发 Agent</div>
  </div>
</div>

<!--
[两人一起]
Agent 的输出很难完全确定，但开发过程仍然可以更可控。今天我们会分别介绍 Context 的组织方式，以及如何重复运行和比较 Agent 的结果。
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
    <div :class="['mt-2 text-white/68 text-sm']">LobeHub 开源工程师</div>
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
    <div :class="['mt-2 text-white/68 text-sm']">AIRI 核心成员 ｜ 数字游民</div>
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
[Neko] 我是 Neko，Project AIRI 的创始人。

[洛灵] 我是洛灵，Project AIRI 的核心成员，也是一名数字游民。接下来先介绍一下我们为什么会持续研究 Agent 的开发方式。
-->

---
title: 过往演讲
class: px-22!
glowSeed: 203
---
<!-- slide:A3 -->

<div class="grid grid-cols-2 gap-4">
  <div
    v-for="index in 4"
    :key="index"
    class="group relative h-51 overflow-hidden rounded-xl bg-black"
  >
    <img
      :src="`/previous-talks/session-${index}.png`"
      :alt="`Neko 的过往演讲 ${index}`"
      class="h-full w-full object-cover transition duration-250 group-hover:opacity-45 group-hover:grayscale"
    />
    <img
      :src="`/previous-talks/session-${index}-qr.png`"
      :alt="`过往演讲 ${index} 的二维码`"
      class="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 opacity-0 transition duration-250 group-hover:opacity-100"
    />
  </div>
</div>

<!--
[Neko] 在 AIRI 之前，我也持续分享 LLM、Kubernetes 和 Agent 相关的工程实践。这些探索最终汇聚到了 Project AIRI：我们希望把 AI 角色带进真实世界，也把 Agent 的开发过程做得更像正常的软件工程。
-->

---
class: py-10 text-center
glow: center
glowSeed: 318
---
<!-- slide:A4 -->

<h1 class="font-rounded">Project AIRI</h1>

<div class="mb-5 text-white/62">尝试重现 Neuro-sama：装载 AI 角色灵魂的开源容器</div>

<img :src="'/airi/airi-screenshot-2.png'" alt="Project AIRI 项目主页" class="mx-auto w-[48rem] rounded-xl" />

<!--
[Neko] Project AIRI 是一个开源的 AI 虚拟伙伴项目。它不只回答问题，还承载角色、实时语音、工具调用，以及进入游戏和虚拟世界的能力。
-->

---
class: py-10 relative text-center
glow: center
---
<!-- slide:A5 -->

<h1 class="font-rounded">Project AIRI</h1>

<img :src="'/airi/airi-github-qr.png'" alt="Project AIRI GitHub 二维码" class="absolute bottom-7 left-9 z-1 w-38 rounded-lg" />
<img :src="'/airi/airi-screenshot-1.png'" alt="Project AIRI 开发界面" class="mx-auto mt-5 w-[48rem] rounded-xl" />

<!--
[Neko] AIRI 的代码、桌面端和角色运行环境都在 GitHub 上开放。它已经可以实时对话，也能进入 Minecraft 和 Factorio；今天后面看到的 Context 与 Benchmark 问题，都来自这类真实 Agent 项目。
-->

---
layout: center
class: text-center
glow: full
glowSeed: 42792
---
<!-- slide:A6 -->

<div class="i-mdi-github mx-auto mb-8 text-7xl text-white/72" />
<div class="text-8xl font-bold tracking-tight text-white">42,792</div>
<div class="mt-4 text-3xl text-white/78">GitHub Stars</div>
<div class="mt-8 font-mono text-sm text-white/42">github.com/moeru-ai/airi · 2026-07-18</div>

<!--
[Neko] 截至 2026 年 7 月 18 日，Project AIRI 在 GitHub 上已经获得 42,792 颗星。这个数字会继续变化，但它说明我们讨论的并不是一个只存在于幻灯片里的概念项目。接下来洛灵从大家最熟悉的写 Agent 开始，看看为什么 Prompt 最后会变成 Context。
-->

---
layout: default
class: flex flex-col
clicks: 2
glow: right
glowOpacity: 0.28
---

<!-- slide:B0 -->

# 让我们从 Prompt 开始吧

<div class="mt-2 text-lg text-white/55">告诉模型角色、目标和约束，再给它可以调用的工具。</div>

<div class="mt-9 grid grid-cols-[1.45fr_1fr] items-center gap-8">

```ts
await generateText({
  model,
  system: 'You are a helpful assistant.',
  prompt: userMessage,
  tools: { search, shell },
})
```

<div class="flex flex-col gap-4">
  <div v-click="1" class="rounded-xl bg-blue-400/8 p-5">
    <div class="font-mono text-sm text-blue-300">Prompt</div>
    <div class="mt-2 text-white/72">把角色和任务写得更清楚</div>
  </div>
  <div v-click="2" class="rounded-xl bg-amber-400/8 p-5">
    <div class="text-sm text-amber-300">效果不稳定？</div>
    <div class="mt-2 text-white/72">第一反应：再改好一点 Prompt</div>
  </div>
</div>

</div>

<!--
[洛灵] 无论是 AIRI，还是大家平时第一次写的 Agent，最初的样子通常都很简单：选一个模型，写 system prompt，把用户输入交给它，再配上几个工具。

[click] 我们会先努力把角色、目标和限制写得更清楚。[click] 如果结果不稳定，最自然的反应就是继续修改 Prompt。但是事情真的有这么简单吗？
-->

---
class: p0
glow: bottom
---
<!-- slide:B1 -->

<div>

# 过往一段时间里有什么火呢？

</div>

<div class="grid grid-cols-2 gap-4 h-[calc(100%-5.25rem)]">
  <div ma flex="~ col gap-2 items-center">
    <img :src="'/ce-anthropic-2.png'" alt="Anthropic 的 Agent Context 构成示意图" w-80 />
  </div>
  <div border="l main" h-full py5 flex="~ col gap-6 justify-center">
    <div flex="~ gap-2" relative v-click>
      <div i-mingcute:message-4-fill text-cyan-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Prompt Engineering</div><div op50>设计提示词的内容与结构</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mingcute:search-fill text-blue-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>RAG</div><div op50>把检索结果加入模型输入</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mingcute:align-center-fill text-lime-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Context Engineering</div><div op50>组织历史消息、记忆和工具结果</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mingcute:toy-horse-fill text-amber-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Harness Engineering</div><div op50>协调运行循环、工具调用和反馈</div></div>
    </div>
    <div flex="~ gap-2" relative v-click>
      <div i-mingcute:refresh-2-line text-purple-300 text-4xl ml--4.5 />
      <div flex="~ col gap-1"><div text-xl>Loop Engineering</div><div op50>循环反馈，自迭代</div></div>
    </div>
  </div>
</div>

<!--
[洛灵]
刚才的代码看起来只有几行，但 Agent 一旦开始工作，模型每次收到的输入就会继续扩大。

[click] 最初是 Prompt Engineering：把角色、目标和约束写清楚。

[click] 接着加入 RAG，把文档和检索结果带进模型输入。

[click] 再往后，还要组织历史消息、记忆和工具结果。关注点从一段 Prompt 扩展成了完整的 Context。

[click] 最外层还有 Agent Harness，负责运行循环、工具调用和反馈。到这里，效果已经不只取决于某一句提示词。

参考：
- Tobi Lütke：https://x.com/tobi/status/1935533422589399127
- Karpathy：https://x.com/karpathy/status/1937902205765607626
- Anthropic：https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
-->

---
class: flex flex-col
clicks: 8
---
<!-- slide:B2 -->

# 看起来 Harness 中 Context Engineering 依然重要

<ContextSources :clicks="$clicks" />

<!--
[洛灵] 具体来看，模型每次调用都要把当前需要的信息放进同一个 Context Window。

[click] 首先是 System Prompt，定义 Agent 的身份和基本规则。

[click] 然后是用户这一次的输入。

[click] 为了延续对话，还要带上相关的历史消息。

[click] 如果任务需要外部知识，就会加入检索结果和长期记忆。

[click] Agent 想要行动，还必须知道有哪些工具、参数是什么。

[click] Skill 会补充某一类任务的做法和约束。

[click] 当前步骤、计划和工具返回值，又构成了不断变化的运行状态。

[click] Context 变长以后，真正困难的是持续选择内容、调整顺序，并在必要时重新整理。
-->

---
layout: default
---
<!-- slide:B3 -->
# 这些 Context 最终都要组装成发给模型的消息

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

<div v-click class="mt-4 text-center text-white/55">即使把内容拆成文件，最终仍要靠字符串拼成一条消息。</div>

<!--
[洛灵]
这是一段真实的 Agent 代码。所有 Context 最终都要变成发给模型的 messages，而这里选择了直接拼字符串。

[click] 开头先用自然语言定义 Agent 此刻要做什么。

[click] 中间开始加入历史消息、未读消息和相关记忆。

[click] 动态变量、默认值和换行符交错在一起，文本结构已经很难一眼确认。

[click] 最后还要继续追加输出格式和行动约束。少一个空格、换行或默认值，都可能到运行时才被发现。

[click] 即使把内容拆进不同文件，最终仍然要把它们重新拼成一条消息。问题已经不是 Prompt 写得够不够好，而是怎样可靠地组织 Context。
-->

---
clicks: 2
class: flex justify-center items-center gap-20 px40 text-xl
---
<!-- slide:B3a -->

<h1 text-4xl absolute :class="$clicks < 1 ? 'text-white' : 'translate-y--18 scale-40 text-white/30'"
transition duration-500 ease-in-out>
  我们需要的，只是更好的 Prompt 吗？
</h1>

<div flex flex-col items-center>

<v-clicks>

<div mt-20>

<h1 flex items-center text="6xl!">
  <img :src="'/ecosystem/velin-logo.svg'" alt="Velin logo" class="mr-4 h-18 w-18" />
  <span>Velin</span>
</h1>

</div>

<div text-base mt-16 text-white:65>
  <span>用 Vue 组件组织持续变化的 Context</span>
</div>

</v-clicks>

</div>

<!--
[洛灵] 走到这里，问题已经不只是某一句 Prompt 写得好不好，而是这些持续变化的内容应该怎样组织。

[click] Velin 把 Vue 熟悉的组件模型带进 Context。[click] 我们可以继续使用组件、Props、条件渲染和响应式更新，把模型最终收到的消息变成一次明确、可检查的渲染结果。
-->

---
class: flex flex-col
glow: right
glowOpacity: 0.28
---
<!-- slide:B4 -->
# Vue 已经提供了组织动态内容所需的能力

<div class="grid gap-2 mt-5">
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-format-text-variant-outline text-xl" />组织文本结构</div>
    <span class="i-mingcute:arrow-right-line text-white/26 text-2xl" />
    <code>template</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-shield-check-outline text-xl" />声明动态输入</div>
    <span class="i-mingcute:arrow-right-line text-white/26 text-2xl" />
    <code>defineProps</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-content-copy text-xl" />复用 Context 片段</div>
    <span class="i-mingcute:arrow-right-line text-white/26 text-2xl" />
    <code>component / import</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-source-branch text-xl" />按条件插入内容</div>
    <span class="i-mingcute:arrow-right-line text-white/26 text-2xl" />
    <code>v-if</code>
  </div>
  <div v-click class="grid grid-cols-[12rem_2rem_1fr] items-center gap-3 min-h-12 px-3 py-2">
    <div class="flex items-center gap-2 text-base"><span class="i-mdi-refresh-auto text-xl" />输入变化后重新渲染</div>
    <span class="i-mingcute:arrow-right-line text-white/26 text-2xl" />
    <code>reactivity</code>
  </div>
</div>

<div v-click class="mt-auto pb-6 text-center text-white/55 font-mono">prompt = f(context)</div>

<!--
[洛灵]
Velin 没有要求我们学习一套完全陌生的组织方式，而是直接复用 Vue 已经提供的能力。

[click] 模板负责表达文本结构。

[click] Props 声明每个 Context 片段需要什么输入。

[click] 组件和 import 负责拆分、组合与复用。

[click] v-if 决定某段内容在什么条件下进入 Context。

[click] 输入发生变化时，响应式系统重新生成结果。

[click] 把 Context 看作输入，最终 Prompt 就成为一次明确的渲染：prompt 等于 context 的函数。
-->

---
layout: default
class: flex flex-col
---
<!-- slide:B5 -->
# 把 Context 写成 Vue 组件

<div class="text-xl opacity-60 pb-3">字符串 → 独立组件 → 有类型的调用</div>

<div class="mt-6 context-component-evolution">

````md magic-move {at:1, duration:850}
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

</div>

<!--
[洛灵]
这里的变化分为三步：先把业务代码中的长字符串移到 `.velin.md`，再用 Props 声明动态内容，最后让调用侧只保留一个有类型的函数调用。代码表达的内容没有改变，但文本结构和输入边界都更容易检查。
-->

---
layout: default
class: flex flex-col
---
<!-- slide:B6 -->
# Skill 也可以写成组件

<div class="mt-10">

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

</div>

<!--
[洛灵]
同一份 Context 往往还要组合人设、行动说明和回复格式。Velin 直接使用 import 和组件调用来组织这些 Skill；需要新增或替换一段内容时，不必回到一个更长的字符串里修改。
-->

---
clicks: 3
---
<!-- slide:B7 -->
# 修改 Props，最终 Context 随之更新

<div class="text-sm opacity-50 pb-3">左侧编写组件，中间预览结果，右侧调整 Props。</div>

<div class="relative">
  <img :src="'/velin-playground-crop.png'" alt="Velin Playground 的源码、Prompt 与 Props 三栏界面" class="rounded-lg" />
  <div v-mark="{ at: 1, type: 'box', color: '#60a5fa' }" class="absolute left-[4.8%] top-[2.5%] h-[96%] w-[36.5%]">
    <span v-click="1" class="absolute left-2 top-2 rounded-xl bg-blue-500/50 px-3 py-1 text-xs">source</span>
  </div>
  <div v-mark="{ at: 2, type: 'box', color: '#34d399' }" class="absolute left-[43.4%] top-[2.5%] h-[38%] w-[31%]">
    <span v-click="2" class="absolute left-2 top-2 rounded-xl bg-emerald-500/50 px-3 py-1 text-xs">result</span>
  </div>
  <div v-mark="{ at: 3, type: 'box', color: '#c084fc' }" class="absolute left-[75.2%] top-[2.5%] h-[35%] w-[23.5%]">
    <span v-click="3" class="absolute left-2 top-2 rounded-xl bg-purple-500/50 px-3 py-1 text-xs">props</span>
  </div>
</div>

<!--
[洛灵]
Playground 把源码、渲染结果和 Props 放在同一个界面里。修改右侧输入后，中间的 Context 会重新渲染，可以预览这组 Props 对应的排版和条件渲染结果。
-->

---
clicks: 4
class: flex flex-col justify-center items-center px-24
---
<!-- slide:B7a -->

<h1 class="text-4xl text-center">
  原生支持主流生态
</h1>

<div class="mt-18 flex w-full items-center justify-center gap-16">
  <div v-click="1" class="flex h-26 w-26 items-center justify-center transition duration-500 ease-in-out">
    <div class="i-simple-icons:vuedotjs text-7xl text-[#42b883]" />
  </div>
  <div v-click="2" class="flex h-26 w-26 items-center justify-center transition duration-500 ease-in-out">
    <div class="i-simple-icons:react text-7xl text-[#61dafb]" />
  </div>
  <div v-click="3" class="flex h-26 w-26 items-center justify-center transition duration-500 ease-in-out">
    <div class="i-simple-icons:markdown text-7xl text-white/85" />
  </div>
  <div v-click="4" class="flex h-26 w-26 items-center justify-center transition duration-500 ease-in-out">
    <div class="i-simple-icons:mdx translate-y-1 text-8xl text-[#f9ac00]" />
  </div>
</div>

<!--
[洛灵]
Velin 不要求大家离开已经熟悉的组件生态。Vue 和 React 可以直接作为原生组件模型使用；如果团队更习惯把内容写在 Markdown 里，也可以选择 Vue Markdown 或 MDX。
-->

---
clicks: 3
class: flex justify-center items-center gap-20 px-40 text-xl
glowSeed: 5830
---
<!-- slide:B7b -->

<h1 text-4xl absolute :class="$clicks < 1 ? 'text-white' : 'translate-y--18 scale-40 text-white/30'"
transition duration-500 ease-in-out>
  只能在浏览器和前端用吗？
</h1>

<div flex flex-col items-center>

<div mt-20 flex items-center gap-18>
  <div v-click="1" flex flex-col items-center gap-5 transition duration-500 ease-in-out>
    <div class="i-logos:chrome text-7xl" />
  </div>
  <div v-click="2" flex flex-col items-center gap-5 transition duration-500 ease-in-out>
    <div class="i-logos:nodejs-icon-alt text-7xl" />
  </div>
  <div v-click="3" flex flex-col items-center gap-5 transition duration-500 ease-in-out>
    <div class="i-unjs:nitro text-7xl text-white/90" />
  </div>
</div>

<div
  text-base mt-16 text-white:65 transition duration-500 ease-in-out
  :class="$clicks < 1 ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'"
>
  <span>浏览器环境直接使用 Web Runtime；Node.js 与 Edge 环境则通过 SSR（server-rendering）完成渲染。</span>
</div>

</div>

<!--
[洛灵]
它不是只能在浏览器里跑。

[click] 浏览器里可以直接使用 Web Runtime。[click] 到 Node.js 里则通过 SSR，也就是 server-rendering 的方式驱动渲染。[click] Edge 环境同样可以由 Nitro 这样的运行时承接 SSR，让同一套组件表达可以跑在不同执行环境里。所以这里的重点不是前端页面，而是组件化描述和渲染 runtime 可以被放到哪里执行。
-->

---
layout: default
class: flex flex-col
---
<!-- slide:B8 -->
# 在实际项目中组织 Prompt

<div class="mt-6 pb-2 text-white/70">
  Cahciua ·
  <a href="https://github.com/Menci/Cahciua" class="text-white/70">github.com/Menci/Cahciua</a>
  · <code>prompts/</code>
</div>

```
prompts/
├── system.velin.md
├── late-binding.velin.md
├── compaction-late-binding.velin.md
├── …
├── image-to-text-system.velin.md
├── sticker-animation-to-text-system.velin.md
└── custom-emoji-to-text-system.velin.md
```

<div class="mt-auto grid grid-cols-3 gap-4 pb-6 text-sm">
  <div v-click class="p-4 rounded-xl bg-green-500/10">
    <div class="text-green-300 font-mono">system</div>
    <div class="opacity-70 pt-1">组织系统说明</div>
  </div>
  <div v-click class="p-4 rounded-xl bg-blue-500/10">
    <div class="text-blue-300 font-mono">late-binding</div>
    <div class="opacity-70 pt-1">注入运行时内容</div>
  </div>
  <div v-click class="p-4 rounded-xl bg-purple-500/10">
    <div class="text-purple-300 font-mono">*-to-text</div>
    <div class="opacity-70 pt-1">将多模态输入转成文本</div>
  </div>
</div>

<!--
[洛灵]
这是 Cahciua 项目中 `prompts/` 目录的节选。系统说明、运行时内容和多模态输入转换分别保存在不同组件中；项目扩大以后，仍然可以按职责找到并修改对应的 Prompt。

Source: https://github.com/Menci/Cahciua
-->

---
layout: default
glowSeed: 2494583128848484862562
---
<!-- slide:B9 -->
# 那我们一起开发一个 Agent 吧！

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
Velin 的工作到这里结束：组件被渲染成 system message，再交给 Agent。加入模型、工具和停止条件以后，同一份消息会进入多轮执行；下一部分从这个循环继续往下看。
-->

---
layout: default
class: flex flex-col
clicks: 4
glowOpacity: 0.4
---
<!-- slide:C1 -->
# Agent 如何一步步完成任务

<div class="mt-8 text-sm text-white/45">渲染后的 messages 会与 model 和 tools 一起交给 Agent 循环</div>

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
  工具结果会写回 messages；模型随后决定继续调用工具，或给出最终回答。
</div>

<!--
[Neko]
Velin 把 Context 渲染成 messages，接下来进入 Agent 的运行过程。模型根据当前消息选择工具，工具执行结果写回 messages，再由模型决定下一步。这个循环会持续到模型给出最终回答，或达到预先设置的停止条件。

同一个任务再次运行时，这条路径不一定完全相同。模型可能选择不同的工具，也可能经过不同的调用次数。
-->

---
layout: default
clicks: 3
---
<!-- slide:C2 -->
# 重复运行同一个任务，会得到不同的结果

<AgentSamplingLab :clicks="$clicks" />

<!--
[Neko]
只运行一两次时，我们看到的只是个别结果，很难判断 Agent 的整体表现。

[click] 把运行次数增加到 10 次，结果开始分散。[click] 增加到 50 次，局部轮廓逐渐出现。[click] 到 200 次时，哪些区域比较稳定、哪些区域容易波动，才更容易观察。

这里不需要记住某个统计指标。关键是：单次结果不足以代表这个 Agent。
-->

---
layout: default
class: py-10 flex flex-col
clicks: 6
---
<!-- slide:C3 -->

<div flex>
  <div flex-1>
    <h1 mb="0!">用重复抽样观察整体表现</h1>
    <span text="sm white/50 nowrap">蒙特卡罗方法提供了一种简单的观察方式</span>
  </div>
  <div flex items-center text-4xl>
    <div i-ph:dice-five mr-2 />
    <span font-normal>Monte Carlo</span>
  </div>
</div>

<div v-click="1" class="mt-14">

Wikipedia:

> Monte Carlo methods are “<span v-mark="{ at: 2, color: 'rgb(144, 200, 255)', type: 'underline' }">based on repeated random sampling for obtaining numerical results</span>.”<sup><a href="https://en.wikipedia.org/wiki/Monte_Carlo_method">[1]</a></sup>

</div>

<div v-click="3" class="mt-12 text-xl leading-10 text-white/75">
  对 Agent 进行评测时，可以<span v-mark="{ at: 4, color: 'rgb(144, 200, 255)', type: 'underline' }">重复运行</span>同一个任务，<span v-mark="{ at: 5, color: 'rgb(144, 200, 255)', type: 'underline' }">记录每次结果</span>，再从这些样本中<span v-mark="{ at: 6, color: 'rgb(144, 200, 255)', type: 'underline' }">观察</span>整体表现。
</div>

<div class="mt-auto pb-2 text-xs text-white/45">
  <a href="https://en.wikipedia.org/wiki/Monte_Carlo_method">[1] Monte Carlo method — Wikipedia</a>
</div>

<!--
[Neko]
蒙特卡罗方法的定义很宽，这里只借用其中最朴素的直觉：通过重复随机抽样获得一组结果。

对应到 Agent，就是固定任务和运行条件，重复执行并记录结果，再汇总这些样本。我们不展开公式，也不要求听众记住指标；这一页只说明为什么后面需要 Benchmark。
-->

---
layout: default
clicks: 7
---
<!-- slide:D1 -->
# 不同的 Benchmark 关注不同能力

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
模型报告通常会同时列出多组 Benchmark，因为每组任务关注的能力并不相同：有些检查知识与推理，有些检查代码、指令遵循，或者 Agent 的工具使用。

这里不逐一解释 Benchmark 的名称，也不横向比较不同报告里的分数。我们只需要确认一件事：想观察什么能力，就要准备相应的任务和判定方式。
-->

---
layout: default
class: flex flex-col
clicks: 4
---
<!-- slide:D2 -->
# 一个 Benchmark，只需要三步

<div class="mt-28 flex items-center justify-center gap-4 text-xl">
  <div v-click="1" class="flex flex-1 items-center justify-center gap-2 whitespace-nowrap">
    <span class="i-ph-file-arrow-up text-4xl text-blue-300" />
    <span>给 Agent 一个输入</span>
  </div>
  <span v-click="2" class="i-ph-arrow-right shrink-0 text-white/30" />
  <div v-click="2" class="flex flex-1 items-center justify-center gap-2 whitespace-nowrap">
    <span class="i-ph-play-circle text-4xl text-green-300" />
    <span>运行待测 Agent</span>
  </div>
  <span v-click="3" class="i-ph-arrow-right shrink-0 text-white/30" />
  <div v-click="3" class="flex flex-1 items-center justify-center gap-2 whitespace-nowrap">
    <span class="i-ph-check-circle text-4xl text-yellow-300" />
    <span>用函数检查结果</span>
  </div>
</div>

<div v-click="4" class="mt-auto pb-6 text-center text-4xl text-purple-200">
  这就是一个最小的 Benchmark。
</div>

<!--
[Neko]
先给 Agent 一个具体输入，再把它当作已有黑盒运行，最后用函数检查结果。检查可以返回布尔值、数字或更具体的评分结果。

这三步已经构成一个最小的 Benchmark。重复运行和汇总结果，是在这个基础上继续增加的能力。
-->

---
layout: default
class: py-10 flex flex-col
glow: right
clicks: 6
---
<!-- slide:D3 -->
# MCPMark：健壮的 MCP 强化学习环境

<span>让 Agent 在真实应用环境中完成任务，再用程序检查环境状态</span>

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
      <span><span class="text-blue-300">38</span> 组初始环境状态</span>
    </div>
    <div v-click="4" class="flex items-center gap-3">
      <span class="i-carbon:chevron-up text-green-300" />
      <span><span class="text-yellow-300">5</span> 类 MCP 服务环境</span>
    </div>
    <div v-click="5" class="flex items-center gap-3">
      <span class="i-carbon:chevron-up text-green-300" />
      <span>用程序检查任务完成后的环境状态</span>
    </div>
  </div>
</div>

<div v-click="6" class="mt-auto pb-6 flex items-center gap-3 text-sm text-white/55">
  <span class="i-ph-users-three text-green-300" />
  <span>共同第一作者、维护者 · <a href="https://openreview.net/forum?id=uobROwBsJm" class="text-white/55 no-underline">ICLR 2026 Poster</a></span>
  <a href="https://arxiv.org/abs/2509.24002" class="text-white/45 no-underline">arXiv:2509.24002</a>
</div>

<!--
[Neko]
MCPMark 是我们实际参与构建的 Agent Benchmark。它把 127 个任务放进五类真实 MCP 环境，并为任务准备 38 个初始状态。Agent 完成多步工具调用以后，评测程序会直接检查环境状态，而不只判断最终回答的文字。

我是 MCPMark 的共同第一作者和维护开发者。这些项目与论文信息用于交代后续判断的实践来源，不需要在这里展开论文内容。
-->

---
layout: default
class: flex flex-col
clicks: 4
---
<!-- slide:D4 -->
# MCPMark 已进入多份模型报告

<div class="mt-5 flex-1 border-l border-white/15">
  <div v-click="1" class="relative pl-8 pb-5">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-green-300" />
    <div class="grid grid-cols-[9rem_1fr] gap-5 items-baseline">
      <div class="text-lg">DeepSeek</div>
      <div>
        <div class="text-base">DeepSeek-V3.2 Technical Report <sup><a href="https://arxiv.org/abs/2512.02556" class="text-white/45 no-underline">[1]</a></sup></div>
        <div class="mt-1 text-sm text-white/55">在 ToolUse 评测中报告 MCP-Mark，并分别比较 thinking 与 non-thinking 模式。</div>
      </div>
    </div>
  </div>

  <div v-click="2" class="relative pl-8 pb-5">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-blue-300" />
    <div class="grid grid-cols-[9rem_1fr] gap-5 items-baseline">
      <div class="text-lg">Qwen</div>
      <div>
        <div class="text-base">
          Qwen3.5 / Qwen3.6 Model Cards
          <sup><a href="https://huggingface.co/Qwen/Qwen3.5-397B-A17B#benchmark-results" class="text-white/45 no-underline">[2]</a></sup>
          <sup><a href="https://huggingface.co/Qwen/Qwen3.6-35B-A3B-FP8" class="text-white/45 no-underline">[3]</a></sup>
        </div>
        <div class="mt-1 text-sm text-white/55">连续两代模型卡都使用 MCPMark 评测 Agent 的工具使用能力。</div>
      </div>
    </div>
  </div>

  <div v-click="3" class="relative pl-8 pb-5">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-purple-300" />
    <div class="grid grid-cols-[9rem_1fr] gap-5 items-baseline">
      <div class="text-lg">Moonshot AI</div>
      <div>
        <div class="text-base">Kimi K2.6 Model Card <sup><a href="https://huggingface.co/moonshotai/Kimi-K2.6" class="text-white/45 no-underline">[4]</a></sup></div>
        <div class="mt-1 text-sm text-white/55">使用 MCPMark 比较模型在真实 MCP 服务中的工具调用表现。</div>
      </div>
    </div>
  </div>

  <div v-click="4" class="relative pl-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-yellow-300" />
    <div class="grid grid-cols-[9rem_1fr] gap-5 items-baseline">
      <div class="text-lg">ByteDance Seed</div>
      <div>
        <div class="text-base">Seed2.0 Model Card <sup><a href="https://arxiv.org/abs/2607.00248" class="text-white/45 no-underline">[5]</a></sup></div>
        <div class="mt-1 text-sm text-white/55">在 Tool Use 部分报告 MCP-Mark，与其他工具使用 Benchmark 一起评测。</div>
      </div>
    </div>
  </div>
</div>

<div class="pb-3 text-xs text-white/42">
  补充：<a href="https://huggingface.co/moonshotai/Kimi-K2.7-Code" class="text-white/55 no-underline">Kimi K2.7 Code</a>
  使用经过人工复核的 MCPMark-Verified，需要与原版结果分开比较。
</div>

<!--
[Neko]
这里列的是模型方在自己的模型卡或技术报告中使用 MCPMark，而不是 MCPMark 论文自行评测过哪些模型。DeepSeek-V3.2、Qwen3.5 和 Qwen3.6、Kimi K2.6、Seed2.0 都在官方材料中报告了相关结果。

Kimi K2.7 Code 使用的是经过人工复核的 MCPMark-Verified，评测配置和任务版本需要单独说明。其他报告里出现的 GPT、Claude 或 Gemini 可能只是对比基线，不能因此说这些模型自己的官方报告采用了 MCPMark。

前面这些页面交代了我们为什么要重复评测，以及实际 Benchmark 会怎样设计。接下来不再讨论 Benchmark 有多复杂，而是直接把它写出来。
-->

---
class: flex justify-center items-center gap-20 px40 text-xl
---

<!-- slide:E1 -->

<h1 text-4xl absolute :class="$clicks < 1 ? 'text-white' : 'translate-y--18 scale-40 text-white/30'"
transition duration-500 ease-in-out>
  Benchmark 没有想象中复杂
</h1>

<div flex flex-col items-center>

<v-clicks>

<div mt-20>

<h1 flex items-center text="6xl!">
  <img :src="'/ecosystem/vieval-logo.svg'" alt="Vieval logo" class="mr-4 h-18 w-18" />
  <span>Vieval</span>
</h1>

</div>

<div text-base mt-16 text-white:65>
  <span>用 TypeScript 测试的方式编写 Benchmark</span>
</div>

</v-clicks>

</div>

<!--
[Neko]
前面看过真实的 Benchmark 以后，这一页先把实现门槛放低。把 Agent 当作一个已经存在的函数：准备输入，调用它，再检查返回结果。这三个动作就构成了一个最小的 Benchmark，后面的组织和统计都建立在这里。

[click] Vieval 负责把这些检查组织起来。[click] 它沿用 TypeScript 测试的写法，让我们可以直接使用熟悉的函数、断言和编辑器工具。下一页先从一个只有几行代码的 Case 开始。
-->

---
layout: default
class: flex flex-col
---

<!-- slide:E2 -->

# 从调用函数、检查结果开始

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

expect(result).toBe('happy')
```

```ts
import { caseOf, describeTask, expect } from 'vieval'
import { analyzeEmotion } from './agent'

describeTask('emotion analysis', () => {
  caseOf('happy message', async () => {
    const result = await analyzeEmotion(
      'I am feeling very happy today!',
    )

    expect(result).toBe('happy')
  })
})
```
````

<div v-click="3" class="mt-auto pb-6 text-center text-white/55">
  调用函数、检查结果，再把它记录成一个 Case。
</div>

<!--
[Neko]
这里继续把 Agent 当作已有黑盒。第一段代码只做一件事：给情绪分类函数一段输入，拿到它的返回结果。评测代码不需要知道模型怎样选择答案，也不需要接管 Agent 的初始化过程。

[click] 接着加入一个最直接的断言。这段输入表达的是开心，因此正确标签应该是 `happy`；只检查结果属于某个枚举范围，并不能判断分类是否正确。需要语义判断时，也可以把检查逻辑换成 LLM Judge。

[click] 最后用 `describeTask` 和 `caseOf` 为这次输入命名。它仍然是同一次函数调用，只是现在可以被 Vieval 发现和运行。[click] 最小循环到这里就完整了。下一页把返回值换成更常见的结构化数据。
-->

---
layout: default
---

<!-- slide:E3 -->

# 检查结构化信息提取结果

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
    id: 'keyword-coverage',
    minScore: 0.8,
    judge: async ({ text }) => ({
      reason: 'Counts required topic keywords',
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
  先确认结构和必填字段，再检查关键词覆盖情况。
</div>

<!--
[洛灵]
第二个 Case 要从文章中提取标题、摘要和关键词。右侧是输入文章和期望的字段形状，左侧代码仍然先调用已有函数。这个例子重要在于：返回了 JSON，并不等于提取任务已经完成。

[click] 第一层先检查类型，确认标题和摘要是字符串、关键词是数组。[click] 第二层继续检查空值和已知关键词，排除只有结构、没有内容的结果。

[click] 最后一段仍然是确定性评分：计算摘要中出现了多少个指定关键词，再把命中数量换算成覆盖率。这里的 `judge` 函数没有调用模型，也不能识别同义表达；如果需要判断改写或语义等价，再把它换成 LLM Judge。[click] 结构检查和关键词覆盖率可以放在同一个 Case 里。接下来把问题推进到更难验证的研究型回答。
-->

---
layout: default
clicks: 4
---

<!-- slide:E4 -->

# 检查引用是否支持对应结论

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
    <div class="text-xl">最终回答非空</div>
    <div class="mt-1 text-sm text-white/45">排除没有返回正文的情况</div>
  </div>
  <div v-click="2" class="relative pl-8 pb-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-blue-300" />
    <div class="text-xl">每条关键结论都有引用</div>
    <div class="mt-1 text-sm text-white/45">记录每条结论对应的 URL</div>
  </div>
  <div v-click="3" class="relative pl-8 pb-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-yellow-300" />
    <div class="text-xl">引用可以定位到实际来源</div>
    <div class="mt-1 text-sm text-white/45">链接可访问，来源可以核验</div>
  </div>
  <div v-click="4" class="relative pl-8">
    <span class="absolute -left-2 top-1 h-4 w-4 rounded-full bg-red-300" />
    <div class="text-xl">来源确实支持这条结论</div>
    <div class="mt-1 text-sm text-white/45">逐条对照结论与原文</div>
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
第三个 Case 接近 Deep Research。左侧的 Agent 返回最终回答，以及结论和 URL 的对应关系。这里不能只统计引用数量，因为一条链接存在，并不代表它支持回答中的那句话。

[click] 第一层确认 Agent 确实给出了回答。[click] 第二层检查每条关键结论是否带有引用。[click] 第三层确认链接可以访问，并能定位到实际来源。[click] 最后一层才核验来源内容是否支持对应结论。

DeepResearchBench 的 FACT 也采用类似过程：先抽取 statement–URL，再验证来源支持关系。三个 Case 到这里说明了同一件事：检查函数可以从简单布尔判断逐步扩展，但 Agent 始终可以保持黑盒。下一页看这些 Case 怎样组织起来。
-->

---
layout: default
clicks: 4
---

<!-- slide:E5 -->

# 从一个 Case 开始组织 Benchmark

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
        <div class="mt-1 text-xs text-white/42">比较不同 Project 或 Workspace 的结果</div>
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
最下面的 Case 是一次具体输入和它的检查。只有一个 Case 时，我们已经能运行评测；层级的作用，是在数量增加以后仍然知道这些任务属于哪里。

[click] 同类 Case 归入一个 Task。[click] 多个 Task 组成 Project。[click] Workspace 再管理多个相关 Project。这里是管理关系，不需要为每一层重新编写 Agent。

[click] Comparison 不属于这条纵向层级，它横跨 Project 或 Workspace，用来比较不同模型、Prompt 或其他方案。层级解决的是“怎样归类”，下一页的 Matrix 解决“同一批 Case 要在多少种条件下运行”。
-->

---
layout: default
clicks: 2
glowSeed: 3949
---

<!-- slide:E6 -->

# 无需重复配置，矩阵超好用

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
      <span class="ml-2 text-white/35">颜色区分 Case，深浅区分两个 Task</span>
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
这里预设两个 Task，每个 Task 有四个 Case。左侧 `runMatrix` 还没有扩展维度，所以右侧先出现 8 个方块；每个方块代表一次实际调度的 Case 运行，颜色用来区分原来的 Case 和 Task。

[click] 加入 English 与中文两种语言以后，同一个 Case 会在两种语言条件下分别运行，方块增加到 16 个，底部色条标记语言。[click] 再加入两个模型，每组语言组合继续展开，最终得到 32 次运行，圆点标记模型。

这里增加的是运行组合，不是新的 Task，也不需要手工复制 Case。既然运行条件会不断增加，结果的评测条件也需要单独表达，下一页把两者拆开。
-->

---
layout: default
---

<!-- slide:E7 -->

# 运行矩阵和评测矩阵分开配置，互不干扰

<div class="grid h-88 grid-cols-[1.45fr_0.7fr] items-stretch gap-7 pt-1">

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

<div class="flex h-full flex-col justify-center gap-6">
  <div class="border-l-2 border-green-300 pl-5">
    <div class="text-xl text-green-300">runMatrix</div>
    <div class="mt-2 text-white/60">设置 Agent 的运行条件</div>
    <div class="mt-2 text-xs text-white/38">模型 · 语言 · Prompt · 参数</div>
  </div>
  <div v-click.none class="border-l-2 border-blue-300 pl-5">
    <div class="text-xl text-blue-300">evalMatrix</div>
    <div class="mt-2 text-white/60">设置结果的评测条件</div>
    <div class="mt-2 text-xs text-white/38">评分标准 · 评测模型</div>
  </div>
</div>

</div>

<!--
[洛灵]
左侧第一段只有 `runMatrix`。模型、语言、Prompt 和参数都属于 Agent 的运行条件，它们决定每次 Case 运行实际使用什么输入和配置。

[click] 第二段加入 `evalMatrix`。评分标准和评测模型属于结果的评测条件，它们决定同一批运行结果怎样被检查和评分。

两组条件独立展开，运行条件不会和评测条件混在一起。这样我们可以只调整 Judge，重新评测已有方案；也可以只调整 Agent 的运行配置，再使用相同标准比较结果。条件明确以后，还要为不同证据选择合适的检查方式。
-->

---
layout: default
class: flex flex-col
clicks: 4
---

<!-- slide:E8 -->

# 格式正确，只是第一步

<div class="mt-8 divide-y divide-white/10 border-y border-white/12 font-mono text-sm">
  <div v-click="1" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <code>{}</code>
    <span class="font-sans text-white/68">→ 格式合法，但缺少字段</span>
    <code class="text-green-300">expect(...).toHaveProperty()</code>
  </div>
  <div v-click="2" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <code>{ "title": "" }</code>
    <span class="font-sans text-white/68">→ 字段存在，但内容为空</span>
    <code class="text-blue-300">toSatisfyStructuredOutput()</code>
  </div>
  <div v-click="3" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <code>tool: search({ query: "" })</code>
    <span class="font-sans text-white/68">→ 工具选择正确，但参数无效</span>
    <code class="text-yellow-300">toSatisfyToolCallArgs()</code>
  </div>
  <div v-click="4" class="grid grid-cols-[1.15fr_1fr_1.1fr] items-center gap-5 px-4 py-5">
    <span class="font-sans">结构完整，内容正确</span>
    <span class="font-sans text-white/68">→ 任务完成</span>
    <code class="text-red-300">toScoreRubricGreaterThan()</code>
  </div>
</div>

<div class="mt-auto grid grid-cols-[1.15fr_1fr_1.1fr] gap-5 px-4 pb-6 text-xs text-white/35">
  <div>示例结果</div>
  <div>需要判断的问题</div>
  <div>对应的检查方法</div>
</div>

<!--
[洛灵]
这一页把前面三个 Case 使用过的检查方式放在一起。它不是 Matcher 目录，而是在说明：不同证据需要回答不同问题，不能用一个“格式正确”代替任务完成。

[click] 空对象可以正常解析，但缺少必须字段。[click] 字段存在也可能没有内容，因此还要检查结构约束和空值。[click] Agent 可能调用了正确工具，却传入无效参数，工具调用本身也需要验证。[click] 只有结构和内容都满足任务要求，才进入最终的语义评分。

这里不需要记住右侧的 Matcher 名称。重要的是先确定手里有什么证据，再选择确定性规则、引用核验或 Judge。运行完成后，这些检查结果还需要能被定位，最后一页看报告里保留了什么。
-->

---
layout: default
clicks: 4
---

<!-- slide:E9 -->

<h1 class="flex items-center justify-center gap-4">
  <div class="i-logos:opentelemetry-icon" />
  <span>OpenTelemetry 接入全链路可观测</span>
</h1>

<div class="mt-5 overflow-hidden rounded-lg bg-stone-950/95 shadow-2xl shadow-neutral-950/35">
  <div class="flex items-center justify-between border-b border-stone-700/20 bg-stone-900/65 px-5 py-3">
    <div class="flex items-center gap-3">
      <div class="i-carbon:tree-view-alt text-xl text-sky-300" />
      <div>
        <div class="font-mono text-sm text-white/82">vieval.run / happy-path</div>
        <div class="font-mono text-[0.65rem] text-white/35">trace_id=run-1784062872971-e70b0ae1</div>
      </div>
    </div>
    <div class="flex items-center gap-2 text-xs">
      <span class="rounded bg-green-400/12 px-2 py-1 text-green-300">passed</span>
      <span class="rounded bg-stone-800/80 px-2 py-1 text-white/45">1.74s</span>
      <span class="rounded bg-stone-800/80 px-2 py-1 text-white/45">run=default</span>
      <span class="rounded bg-stone-800/80 px-2 py-1 text-white/45">eval=default</span>
    </div>
  </div>
  <div class="grid grid-cols-[1.05fr_1.35fr_0.75fr]">
    <div class="border-r border-stone-700/20 p-4">
      <div class="space-y-2 font-mono text-xs">
        <div v-click="1" class="flex items-center gap-2 text-white/80">
          <span class="h-2 w-2 rounded-full bg-sky-300" />
          <span>case.returns_happy</span>
        </div>
        <div v-click="2" class="ml-5 flex items-center gap-2 text-white/65">
          <span class="h-2 w-2 rounded-full bg-blue-300" />
          <span>agent.generateText</span>
        </div>
        <div v-click="2" class="ml-10 flex items-center gap-2 text-white/50">
          <span class="h-2 w-2 rounded-full bg-cyan-300" />
          <span>tool.search</span>
        </div>
        <div v-click="3" class="ml-5 flex items-center gap-2 text-white/65">
          <span class="h-2 w-2 rounded-full bg-yellow-300" />
          <span>eval.structured_output</span>
        </div>
        <div v-click="3" class="ml-5 flex items-center gap-2 text-white/65">
          <span class="h-2 w-2 rounded-full bg-amber-300" />
          <span>eval.rubric_judge</span>
        </div>
        <div v-click="4" class="ml-5 flex items-center gap-2 text-white/65">
          <span class="h-2 w-2 rounded-full bg-red-300" />
          <span>artifact.write_report</span>
        </div>
      </div>
    </div>
    <div class="border-r border-stone-700/20 p-4">
      <div class="relative h-[15.6rem] overflow-hidden rounded bg-stone-950/70">
        <div class="absolute inset-y-0 left-[22%] border-l border-stone-700/20" />
        <div class="absolute inset-y-0 left-[46%] border-l border-stone-700/20" />
        <div class="absolute inset-y-0 left-[72%] border-l border-stone-700/20" />
        <div v-click="1" class="absolute left-[5%] top-[10%] h-6 w-[86%] rounded bg-sky-300/20">
          <span class="absolute left-2 top-1 font-mono text-[0.62rem] text-sky-100">case</span>
        </div>
        <div v-click="2" class="absolute left-[18%] top-[27%] h-6 w-[48%] rounded bg-blue-300/25">
          <span class="absolute left-2 top-1 font-mono text-[0.62rem] text-blue-100">agent</span>
        </div>
        <div v-click="2" class="absolute left-[34%] top-[42%] h-5 w-[20%] rounded bg-cyan-300/25">
          <span class="absolute left-2 top-0.5 font-mono text-[0.58rem] text-cyan-100">tool</span>
        </div>
        <div v-click="3" class="absolute left-[66%] top-[58%] h-5 w-[13%] rounded bg-yellow-300/25">
          <span class="absolute left-2 top-0.5 font-mono text-[0.58rem] text-yellow-100">check</span>
        </div>
        <div v-click="3" class="absolute left-[76%] top-[72%] h-5 w-[12%] rounded bg-amber-300/25">
          <span class="absolute left-2 top-0.5 font-mono text-[0.58rem] text-amber-100">judge</span>
        </div>
        <div v-click="4" class="absolute left-[89%] top-[86%] h-5 w-[8%] rounded bg-red-300/25">
          <span class="absolute left-2 top-0.5 font-mono text-[0.58rem] text-red-100">json</span>
        </div>
      </div>
    </div>
    <div class="p-4">
    </div>
  </div>
</div>

<!--
[Neko]
运行 Project 后，Vieval 不只是写出一个结果 JSON，而是把每个 Case 当成一条可以观察的 Trace。这样前面定义的 Case、运行条件、评测条件和检查结果，最后都不会丢失。

[click] 第一段是 Case 本身：输入是什么，期望是什么，从哪里开始检查。[click] 第二段进入运行链路，OpenTelemetry span 会把 Agent 调用、工具参数、耗时和错误串起来，同时记录它属于哪组 `runMatrix`。[click] 第三段是评测链路：结构检查、引用核验和 Judge 分数都会带着 `evalMatrix` 条件进入结果。[click] 最后落到 artifacts：报告目录、JSON 和日志能重新定位这一次运行。

所以这里的重点不是某个字段，而是可观测性闭环。如果某次结果异常，可以从 Case 追到输入、模型调用、工具调用和评测过程；比较不同方案时，也能确认结果来自哪组运行条件和评测条件。Vieval 部分到这里形成一条完整路径：编写 Case，组织并展开运行，选择检查方式，最后留下可以比较的结果。
-->

---
layout: default
class: flex flex-col
clicks: 1
---

<!-- slide:F1 -->

# 组 · 合 · 在 · 一 · 起

<div class="mt-22 w-full flex items-center gap-4">
  <div class="flex flex-col items-center justify-center gap-3 flex-1">
    <h1 flex items-center gap-3>
      <img :src="'/ecosystem/velin-logo.svg'" alt="Velin logo" class="size-20" />
      <span class="text-4xl font-bold">Velin</span>
    </h1>
    <div class="text-lg text-white/65 w-60 text-center">像 Vue 组件一样编写、组合和复用 Context</div>
  </div>

  <div class="i-mingcute:large-arrow-right-fill size-20 text-white/30" />

  <div class="flex flex-col items-center justify-center gap-3 flex-1">
    <h1 flex items-center gap-3>
      <img :src="'/ecosystem/vieval-logo.svg'" alt="Vieval logo" class="size-20" />
      <span class="text-4xl font-vieval font-light">Vieval</span>
    </h1>
    <div class="text-lg text-white/65 w-60 text-center">像 Vitest 测试一样编写、组合和复用 Benchmark</div>
  </div>
</div>

<div v-click class="mt-auto pb-6 text-center text-xl text-white/75">
  组合式 Context，持续集成的 Benchmark
</div>

<!--
[两人]
Velin 让 Prompt 和 Context 像 Vue 组件一样编写、组合和复用。Vieval 从几个普通函数开始组织 Benchmark，并保留可以比较的运行结果。这就是今天介绍的两条主线。
-->

---
layout: default
---

<!-- slide:F2 -->

# 我们还在开发这些项目

<MoeruEcosystem />

<!--
[两人]
这一页列出我们正在维护和参与的其他项目。它们关注的方向和成熟度各不相同，这里只保留项目名称和仓库入口，方便大家会后查看。
-->

---
layout: center
class: text-center
---

<!-- slide:F3 -->

# 谢谢

<div class="grid grid-cols-3 gap-10 mt-9">
  <div class="rounded-xl bg-white/4 px-5 py-5">
    <img :src="'/qr-velin.png'" alt="Velin 二维码" class="w-32 h-32 bg-white p-1 mx-auto">
    <div class="mt-3">Velin</div>
    <div class="mt-1 text-xs text-white/45">moeru-ai/velin</div>
  </div>
  <div class="rounded-xl bg-white/4 px-5 py-5">
    <img :src="'/qr-vieval.png'" alt="Vieval 二维码" class="w-32 h-32 bg-white p-1 mx-auto">
    <div class="mt-3">Vieval</div>
    <div class="mt-1 text-xs text-white/45">vieval-dev/vieval</div>
  </div>
  <div class="rounded-xl bg-white/4 px-5 py-5">
    <img :src="'/qr-airi.png'" alt="AIRI 二维码" class="w-32 h-32 bg-white p-1 mx-auto">
    <div class="mt-3">AIRI</div>
    <div class="mt-1 text-xs text-white/45">moeru-ai/airi</div>
  </div>
</div>

<div class="mt-8 text-white/60">洛灵 @luoling8192 · Neko @nekomeowww</div>

<!--
[两人]
谢谢大家。接下来留三分钟交流，也欢迎会后查看项目或继续讨论。
-->
