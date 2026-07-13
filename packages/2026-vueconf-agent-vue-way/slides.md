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
  用 Vue 的方式解决 Agent 开发里的随机性：Velin 灵活编排上下文，Vieval 评测这套编排是否达标。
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

<div :class="['flex items-center justify-center flex-col']">
  <div :class="['opacity-50', 'translate-y--15 scale-95']">
    <ConceptReel />
  </div>

  <div :class="['flex flex-col items-center justify-center gap-4']">
    <div :class="['text-white/30 text-xl']">Taming uncertainty in Agent development</div>
    <div :class="['m-0 mt-1 text-white text-6xl leading-none']">不可控下的可控</div>
    <div :class="['mt-0.6 text-white/82 text-1.5rem']">用 Vue 的方式开发 Agent</div>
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

<div :class="['grid grid-cols-2 gap-28 items-start']">
  <article v-click :class="['flex flex-col items-center text-center']">
    <img :src="'/avatar-nekomeowww.png'" alt="Neko" :class="['w-50 h-50 mb-4 object-cover rounded-full', 'border border-white/12 shadow-[0_1.25rem_4rem_rgb(0_0_0_/_24%)]']" />
    <h2 :class="['m-0 text-white text-2rem leading-1.15 tracking-0']">Neko</h2>
    <div :class="['mt-1.8 text-white/68 text-0.93rem']">Project AIRI 创始人 · Vieval 作者</div>
    <div :class="['mt-3.2 flex items-center gap-1.6', 'text-white/78 text-0.88rem font-mono underline decoration-dashed decoration-white/45 underline-offset-3']"><mdi-github /> nekomeowww</div>
  </article>

  <article v-click :class="['flex flex-col items-center text-center']">
    <img :src="'/avatar-luoling8192.png'" alt="RainbowBird 洛灵" :class="['w-50 h-50 mb-4 object-cover rounded-full', 'border border-white/12 shadow-[0_1.25rem_4rem_rgb(0_0_0_/_24%)]']" />
    <h2 :class="['m-0 text-white text-2rem leading-1.15 tracking-0']">RainbowBird 洛灵</h2>
    <div :class="['mt-1.8 text-white/68 text-0.93rem']">AIRI 核心成员 · Velin 作者</div>
    <div :class="['mt-3.2 flex items-center gap-1.6', 'text-white/78 text-0.88rem font-mono underline decoration-dashed decoration-white/45 underline-offset-3']"><mdi-github /> luoling8192</div>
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

<div :class="['grid w-full h-full grid-cols-[0.9fr_1.1fr] gap-16 items-center']">
<div :class="['grid place-items-center text-white/72 text-14rem', 'drop-shadow-[0_1rem_4rem_rgb(0_0_0_/_25%)]']">
  <img :src="'/airi-logo.svg'" alt="AIRI logo" :class="['w-60 h-60 object-cover rounded-15', 'border border-white/10 shadow-[0_1.5rem_5rem_rgb(0_0_0_/_28%)]']" />
</div>

<div :class="['flex flex-col justify-center']">
  <div :class="['text-white/30 text-base tracking-0.02em']">The agent we build for real</div>
  <h1 :class="['m-0 mt-0.8 text-white text-5rem leading-none tracking--0.035em']">AIRI</h1>
  <div :class="['mt-3.4 text-white/78 text-1.3rem']">一个开源的 AI 虚拟伙伴</div>
  <div :class="['mt-4.4 text-white/42 text-0.9rem']">实时对话 / Minecraft 行动 / 稳定人设</div>
</div>
</div>

<!--
[Neko]
放一张 AIRI 动图/截图。一句话带过，重点是它是个真在跑的 Agent，后面案例都从它来。
-->

<!-- TODO: 放 AIRI 演示动图 public/airi-demo.gif -->

---
layout: section
---

# 1. 一个所有人都熟的处境

<!--
[两人任一，建议洛灵]
这一段要慢，要让人点头。痛点没立住，后面两个工具就变成推销。
-->

---

# 改一行 prompt，跑两次翻车

<div class="grid grid-cols-2 gap-8 pt-8">
<div v-click :class="['px-5 py-4 rounded-lg', 'border border-white/8 bg-green-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']">

<div class="font-bold flex items-center gap-2"><mdi-check-circle class="text-green-400" /> 第 1 次运行</div>

<div class="text-sm opacity-70 pt-2">结果还行，以为改对了</div>

</div>
<div v-click :class="['px-5 py-4 rounded-lg', 'border border-white/8 bg-red-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']">

<div class="font-bold flex items-center gap-2"><mdi-close-circle class="text-red-400" /> 第 2 次运行</div>

<div class="text-sm opacity-70 pt-2">同一段 prompt，翻车</div>

</div>
</div>

<div v-click class="pt-10 text-xl">

你不知道这次改动是**把功能做对了**，还是**只是这次蒙对了**。

</div>

<!--
[洛灵]
互动：有多少人改 Agent 是靠感觉？举手。
-->

---

# 随机性会出现在三个环节

<div class="flex justify-center gap-6 pt-8">
<div v-click :class="['px-5 py-4 rounded-lg flex items-center gap-3', 'border border-white/8 bg-white/5 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']"><mdi-message-processing-outline class="text-green-400" /> 回复内容</div>
<div v-click :class="['px-5 py-4 rounded-lg flex items-center gap-3', 'border border-white/8 bg-white/5 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']"><mdi-tools class="text-green-400" /> 工具选择</div>
<div v-click :class="['px-5 py-4 rounded-lg flex items-center gap-3', 'border border-white/8 bg-white/5 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']"><mdi-directions-fork class="text-green-400" /> 动作决策</div>
</div>

<div v-click class="pt-12 flex items-center justify-center gap-3 text-2xl opacity-90">
<span>同一输入</span><mdi-arrow-right-thin /><span>多条可能路径</span><mdi-arrow-right-thin /><span>多种结果</span>
</div>

<!--
[洛灵]
随机性会在回复、工具选择和动作决策中表现出来；单跑一次很难说明改动的整体效果。
-->

---

# 我们把不确定性拆成两层

<div class="grid grid-cols-2 gap-10 pt-10">
<div v-click :class="['p-6 rounded-lg text-center', 'border border-white/8 bg-green-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']">

<div class="text-sm opacity-60">第一层</div>

## 编排

<div class="text-sm opacity-70 pt-1">上下文如何结构化、复用和演进</div>

<div class="pt-3 text-3xl font-bold text-green-300">Velin</div>

</div>
<div v-click :class="['p-6 rounded-lg text-center', 'border border-white/8 bg-blue-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']">

<div class="text-sm opacity-60">第二层</div>

## 评测

<div class="text-sm opacity-70 pt-1">如何判断这套编排是否达标</div>

<div class="pt-3 text-3xl font-bold text-blue-300">Vieval</div>

</div>
</div>

<div v-click class="pt-8 text-center opacity-50 text-sm">
两个工具，组成同一个问题的上下游
</div>

<!--
[洛灵]
预告双工具，并强调它们是上下游关系，埋钩子到第 5 节。
-->

---
layout: section
---

# 第一层：编排 · Velin

<div class="opacity-50 text-base">洛灵</div>

---
glow: right
glowOpacity: 0.3
---

# 现在好像不提及 Prompt Engineering 了？

<div :class="['relative grid gap-2.2 mt-6']">
  <div :class="['absolute top-6 bottom-6 left-33.4 w-px', 'bg-gradient-to-b from-transparent via-white/20 to-transparent']" />
  <div v-click :class="['grid grid-cols-[7rem_2.7rem_1fr] gap-3 items-center min-h-16.4']">
    <div :class="['text-right text-white/38 text-0.78rem font-mono']">2022–23</div>
    <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-blue-400/38 bg-blue-400/18 text-blue-300 text-1.25rem shadow-[0_0_2rem_rgb(96_165_250_/_18%)]']"><mdi-message-processing-outline /></div>
    <div :class="['flex flex-col gap-0.2 text-white/48 text-0.82rem']">
      <div :class="['text-white text-1.05rem']">Prompt Engineering</div>
      <div>大家开始研究：提示词的措辞如何影响结果</div>
    </div>
  </div>

  <div v-click :class="['grid grid-cols-[7rem_2.7rem_1fr] gap-3 items-center min-h-16.4']">
    <div :class="['text-right text-white/38 text-0.78rem font-mono']">2023–24</div>
    <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-lime-400/38 bg-lime-400/18 text-lime-300 text-1.25rem shadow-[0_0_2rem_rgb(163_230_53_/_18%)]']"><mdi-database-search-outline /></div>
    <div :class="['flex flex-col gap-0.2 text-white/48 text-0.82rem']">
      <div :class="['text-white text-1.05rem']">RAG</div>
      <div>检索结果开始进入 prompt，「写」变成「组装」</div>
    </div>
  </div>

  <div v-click :class="['grid grid-cols-[7rem_2.7rem_1fr] gap-3 items-center min-h-16.4']">
    <div :class="['text-right text-white/38 text-0.78rem font-mono']">2025.06</div>
    <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-amber-400/38 bg-amber-400/18 text-amber-300 text-1.25rem shadow-[0_0_2rem_rgb(251_191_36_/_18%)]']"><mdi-layers-triple-outline /></div>
    <div :class="['flex flex-col gap-0.2 text-white/48 text-0.82rem']">
      <div :class="['text-white text-1.05rem']">Context Engineering</div>
      <div>Tobi Lütke、Karpathy：这个词更准确</div>
    </div>
  </div>

  <div v-click :class="['grid grid-cols-[7rem_2.7rem_1fr] gap-3 items-center min-h-16.4']">
    <div :class="['text-right text-white/38 text-0.78rem font-mono']">2025–26</div>
    <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-purple-400/38 bg-purple-400/18 text-purple-300 text-1.25rem shadow-[0_0_2rem_rgb(192_132_252_/_18%)]']"><mdi-filter-cog-outline /></div>
    <div :class="['flex flex-col gap-0.2 text-white/48 text-0.82rem']">
      <div :class="['text-white text-1.05rem']">Harness Engineering + Loop Engineering</div>
      <div>把上下文、工具与反馈循环一起工程化</div>
    </div>
  </div>
</div>

<!--
[洛灵]
讲 Velin 前先把「写 prompt」这件事放到更大的背景里。
来源：
- Tobi Lütke 2025 年 6 月的推文（Karpathy 是在 +1 他）:"the art of providing all the context for the task to be plausibly solvable by the LLM"
- Karpathy 2025-06-25: "+1 for context engineering over prompt engineering... the delicate art and science of filling the context window with just the right information for the next step" (x.com/karpathy/status/1937902205765607626)
- Anthropic 2025-09-29《Effective context engineering for AI agents》： anthropic.com/engineering/effective-context-engineering-for-ai-agents
-->

---

# 为什么需要它：prompt 只是 context 的一小块

<img :src="'/ce-anthropic-2.png'" class="rounded-lg h-86 mx-auto" />

<div v-click class="pt-3 text-center">

context window 是<b>有限资源</b><span class="opacity-70">：内容越长，相关信号越容易被淹没（context rot）</span>

</div>

<!--
[洛灵]
图出自 Anthropic《Effective context engineering for AI agents》。
左边：单轮问答时代，system prompt + user message 就完了，所以那时叫 prompt engineering。
右边：Agent 时代，工具定义、记忆文件、检索文档、历史消息都要进 context window，而且每一步循环都要重新「策展」（curation）。
context rot:needle-in-a-haystack 实验表明 token 越多，模型从 context 里准确回忆的能力越差。所以不是塞得越多越好，是要在每一步挑出信号最高的最小集合。
-->

---
glow: right
glowOpacity: 0.28
---

# 拆解：几个代表性 Agent 如何管理 context

<div :class="['grid grid-cols-3 gap-3.4 mt-5.4']">
  <article v-click :class="['min-h-50 p-5 rounded-2.2 border backdrop-blur-[14px] shadow-[inset_0_1px_0_rgb(255_255_255_/_5%)]', 'text-white/82', 'border-teal-300/22 bg-gradient-to-br from-teal-300/18 to-teal-300/8']">
    <img :src="'/codex-logo.svg'" alt="Codex logo" :class="['w-13.6 h-13.6 mb-5 object-contain text-2.4rem']" />
    <div :class="['text-white text-1.3rem']">Codex <span class="ml-1 text-white/34 text-0.72rem font-400">OpenAI</span></div>
    <div :class="['flex flex-col gap-1.8 mt-2.6', 'text-white/48 text-0.78rem leading-1.5']">
      <div><code>AGENTS.md</code> 全局 → repo → 子目录</div>
      <div>context 超阈值自动压缩</div>
    </div>
  </article>

  <article v-click :class="['min-h-50 p-5 rounded-2.2 border backdrop-blur-[14px] shadow-[inset_0_1px_0_rgb(255_255_255_/_5%)]', 'text-white/82', 'border-purple-300/22 bg-gradient-to-br from-purple-300/18 to-purple-300/8']">
    <img :src="'/openclaw-logo.svg'" alt="OpenClaw logo" :class="['w-13.6 h-13.6 mb-5 object-contain text-2.4rem']" />
    <div :class="['text-white text-1.3rem']">OpenClaw</div>
    <div :class="['flex flex-col gap-1.8 mt-2.6', 'text-white/48 text-0.78rem leading-1.5']">
      <div>认知状态落在 markdown 文件</div>
      <div>醒来先读文件，再干活</div>
    </div>
  </article>

  <article v-click :class="['min-h-50 p-5 rounded-2.2 border backdrop-blur-[14px] shadow-[inset_0_1px_0_rgb(255_255_255_/_5%)]', 'text-white/82', 'border-orange-300/22 bg-gradient-to-br from-orange-300/18 to-orange-300/8']">
    <img :src="'/hermes-logo.webp'" alt="Hermes Agent logo" :class="['block w-13.6 h-13.6 mb-5 object-contain', 'drop-shadow-[0_0.3rem_0.75rem_rgb(0_0_0_/_30%)]']" />
    <div :class="['text-white text-1.3rem']">Hermes <span class="ml-1 text-white/34 text-0.72rem font-400">Nous Research</span></div>
    <div :class="['flex flex-col gap-1.8 mt-2.6', 'text-white/48 text-0.78rem leading-1.5']">
      <div>稳定层 → 上下文层 → 易变层</div>
      <div>50% / 85% 两级压缩</div>
    </div>
  </article>

</div>

<div v-click :class="['mt-4.4 text-center text-white/55 text-0.86rem']">
实现各不相同，但它们都要解决同一个问题：<b>如何组装 context</b>
</div>

<!--
[洛灵]
这里选三个有代表性的 Agent：
- Codex:AGENTS.md 从全局到子目录 root-to-leaf 拼接，文件越靠近当前目录越后拼、优先级越高；超阈值自动 compaction
- Hermes(NousResearch/hermes-agent):prompt assembly 分 Stable / Context / Volatile 三层，方便 prompt caching;ContextCompressor 50% 触发，session hygiene 85% 兜底
- OpenClaw（Peter Steinberger）：所有认知状态都是磁盘上的 markdown 文件（SOUL.md / USER.md / MEMORY.md / memory/YYYY-MM-DD.md），每次醒来先读文件；配了 embedding provider 时也有 memory_search 混合检索，所以台上别说「它不用 RAG」
-->

---

# 共同观察：最终都要完成文本与 context 的组装

<div class="pt-2">

<v-clicks>

- 读文件 → 按顺序拼 → 模板替换，是常见路径
- 类型约束很难贯穿到最终文本
- 复用通常停留在文件引用或字符串层面
- 输入变化后，需要显式重新组装

</v-clicks>

</div>

<div v-click class="pt-8 text-center text-xl">

context 的组装，可以看成一个<b>渲染问题</b><br/>
<span class="opacity-60 text-base">而渲染，是前端最熟悉的问题之一</span>

</div>

<!--
[洛灵]
这一页是从「业界现状」转向「我们的方案」的桥。
这些系统各有自己的 context 管理方式，但最终文本的可预览、可组合和可维护仍有改进空间。
「渲染问题」三个字是钩子，直接接下一页我们自己的翻车代码。
-->

---

# 先看我们自己的真实代码

<div class="opacity-60 pb-2">AIRI Telegram bot 的 <code>read-message.ts</code>（旧版，一字未改）</div>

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
逐条 click 讲痛点：
1. 这段 prompt 埋在一个 100 行的函数最底部，上面是 embedding、检索、日志，想看 prompt 全貌得在业务代码里刨
2. 数据全靠模板字符串插进去，fallback `|| 'No messages'` 手写在拼接里
3. 仔细看第 4-5 行：两句话之间没有空格没有换行，拼出来直接粘在一起。这个 bug 在生产上跑了很久，没人发现，因为没人能「预览」这段 prompt
4. 改一句话要小心翼翼数引号、数 \n
真实链接：moeru-ai/airi services/telegram-bot（git 历史 1c5c6fb 之前）
-->

---
glow: right
glowOpacity: 0.28
---

# 而这些问题，前端早已解决

<div :class="['grid gap-1.8 mt-4.8']">
  <div v-click :class="['grid grid-cols-[11.5rem_2.25rem_1fr] gap-3.2 items-center min-h-14.2 px-3 py-1.8 border-b border-white/7']">
    <div :class="['flex items-center gap-2.2 text-1rem [&_svg]:text-1.35rem']"><mdi-format-text-variant-outline /> 排版靠拼接</div>
    <mdi-arrow-right-thin class="text-white/26 text-1.55rem" />
    <div :class="['grid grid-cols-[7.2rem_1fr] gap-3.2 items-center text-0.83rem', '[&_code]:text-0.75rem [&_code]:text-center [&_span]:text-white/62']"><code>&lt;template&gt;</code><span>排版就是模板本身，直接预览最终 prompt</span></div>
  </div>

  <div v-click :class="['grid grid-cols-[11.5rem_2.25rem_1fr] gap-3.2 items-center min-h-14.2 px-3 py-1.8 border-b border-white/7']">
    <div :class="['flex items-center gap-2.2 text-1rem [&_svg]:text-1.35rem']"><mdi-shield-check-outline /> 没有类型</div>
    <mdi-arrow-right-thin class="text-white/26 text-1.55rem" />
    <div :class="['grid grid-cols-[7.2rem_1fr] gap-3.2 items-center text-0.83rem', '[&_code]:text-0.75rem [&_code]:text-center [&_span]:text-white/62']"><code>defineProps</code><span>输入有类型，少传变量在编译期报错</span></div>
  </div>

  <div v-click :class="['grid grid-cols-[11.5rem_2.25rem_1fr] gap-3.2 items-center min-h-14.2 px-3 py-1.8 border-b border-white/7']">
    <div :class="['flex items-center gap-2.2 text-1rem [&_svg]:text-1.35rem']"><mdi-content-copy /> 复用靠复制</div>
    <mdi-arrow-right-thin class="text-white/26 text-1.55rem" />
    <div :class="['grid grid-cols-[7.2rem_1fr] gap-3.2 items-center text-0.83rem', '[&_code]:text-0.75rem [&_code]:text-center [&_span]:text-white/62']"><code>import</code><span>人设和输出格式都能拆成组件</span></div>
  </div>

  <div v-click :class="['grid grid-cols-[11.5rem_2.25rem_1fr] gap-3.2 items-center min-h-14.2 px-3 py-1.8 border-b border-white/7']">
    <div :class="['flex items-center gap-2.2 text-1rem [&_svg]:text-1.35rem']"><mdi-refresh-auto /> 输入手动重拼</div>
    <mdi-arrow-right-thin class="text-white/26 text-1.55rem" />
    <div :class="['grid grid-cols-[7.2rem_1fr] gap-3.2 items-center text-0.83rem', '[&_code]:text-0.75rem [&_code]:text-center [&_span]:text-white/62']"><code>reactivity</code><span>context 变化，prompt 自动重新渲染</span></div>
  </div>
</div>

<div v-click :class="['mt-4.8 text-center text-white/55 text-1.05rem font-mono']">
UI = f(state) <span class="mx-4.4 text-white/22">→</span> <b>prompt = f(context)</b>
</div>

<!--
[洛灵]
转折页：痛点和 Vue 能力一一对应。最后一句是整节的题眼，慢讲。
-->

---

# 所以我们做了 Velin

<div class="text-xl opacity-60 pb-3">把 prompt 从业务代码里拆出来</div>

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
shiki magic-move，三步：
1. 起点：刚才那坨拼接
2. 变成 .velin.md：排版就是 markdown 本身，输入是 defineProps,typo 编译期报错
3. 业务代码里只剩一个类型安全的函数调用，prompt 从业务流程中独立出来
这三段都是 AIRI 仓库里的真实代码（现在跑在生产上的就是第 2、3 步）。
-->

---

# Velin：用 Vue SFC / Markdown 编排 prompt

<div class="opacity-60 pb-2">渲染出来的不是 DOM，是<b>最终字符串</b></div>

<div class="grid grid-cols-2 gap-6 pt-2">

```velin
<!-- character-card.vue -->
<script setup>
defineProps<{ name: string; tone: string }>()
</script>

<template>
你是 {{ name }}。
说话时保持 {{ tone }} 的语气。
</template>
```

<div class="pt-2">

<div class="font-bold pb-2">三种用法</div>

<div class="text-sm opacity-90 leading-7">

<v-clicks>

- Node / 浏览器里调一下 → 拿到字符串
- Vue 应用里 `usePrompt` → 跟着输入自动更新
- 一份 SFC 同时驱动 UI 和 prompt

</v-clicks>

</div>

<div v-click class="pt-4 font-bold text-green-300">
prompt 源码：字符串拼接 → 结构化模板
</div>

</div>
</div>

<!--
[洛灵]
强调渲染目标是字符串不是 DOM，这是整个项目的核心 trick。
-->

---

# 从一句话开始，渐进式长成 Agent prompt

<div class="text-sm opacity-50 pb-2">和 Vue 一样：用多少，拿多少</div>

````md magic-move {at:1}
```md
你是一个 Telegram 群聊里的虚拟角色。
保持温柔的语气，用中文回复。
```

```velin
<script setup lang="ts">
defineProps<{ name: string, tone: string }>()
</script>

你是 {{ name }}，一个 Telegram 群聊里的虚拟角色。
保持{{ tone }}的语气，用中文回复。
```

```velin
<script setup lang="ts">
defineProps<{ name: string, tone: string, unreadCount: number }>()
</script>

你是 {{ name }}，一个 Telegram 群聊里的虚拟角色。
保持{{ tone }}的语气，用中文回复。

<template v-if="unreadCount > 0">
你有 {{ unreadCount }} 条未读消息，先读完再决定要不要说话。
</template>
<template v-else>
群里现在没有新消息，你可以主动发起话题。
</template>
```

```velin
<script setup lang="ts">
import PersonaCard from './persona-card.velin.md'
import ReplyFormat from './reply-format.velin.md'

defineProps<{ name: string, tone: string, unreadCount: number }>()
</script>

<PersonaCard :name="name" :tone="tone" />

<template v-if="unreadCount > 0">
你有 {{ unreadCount }} 条未读消息，先读完再决定要不要说话。
</template>

<ReplyFormat />
```

```ts
// 在 Vue 应用里：prompt 变成响应式的
const { prompt } = usePrompt(ReadMessages, {
  name,        // ref：角色改名，prompt 跟着变
  tone,        // ref：界面上调语气，prompt 跟着变
  unreadCount, // ref：新消息进来，prompt 自动重渲染
})
```
````

<div class="pt-3 text-sm opacity-60">

① 纯文本<span v-click="1"> → ② 变量：`defineProps`</span><span v-click="2"> → ③ 逻辑：`v-if`</span><span v-click="3"> → ④ 复用：组件</span><span v-click="4"> → ⑤ 响应式：`usePrompt`</span>

</div>

<!--
[洛灵]
渐进式是这页的关键词，和 Vue 的渐进式框架定位呼应：
① 一段纯 markdown 也是合法的 velin prompt
② 需要变量了，加 defineProps，有类型
③ 需要分支了，v-if / v-else，不再是三元表达式套字符串
④ 需要复用了，人设片段抽成组件 import
⑤ 放进 Vue 应用，输入一变 prompt 自动重渲染
每一步都只为当下的需要付出，这就是「用 Vue 的方式」。
-->

---

# Velin Playground

<div class="text-sm opacity-50 pb-3">左边写 SFC，能 `import` npm 包 · 中间实时渲染出 prompt · 右边改 props 立刻重渲染</div>

<img :src="'/velin-playground-crop.png'" class="rounded-lg shadow-lg" />

<!--
[洛灵]
Velin Playground 截图：左边写 SFC（import 了 @vueuse/core 的 useCounter），中间实时渲染出的 prompt，右边 props 面板直接改输入，改了立刻重渲染。
velin.dev 当前不可用，现场用截图 / 本地 playground 演示。
-->

---

# 生产项目真的这么用

<div class="grid grid-cols-2 gap-6 pt-2">
<div>

<div class="pb-1"><b>AIRI</b> <span class="text-sm opacity-50">Telegram bot</span></div>

```
prompts/
├── personality-v1.velin.md        # 人设
├── system-ticking-v1.velin.md     # 心跳系统提示词
├── action-gen.velin.md            # 动作生成
├── action-read-messages.velin.md  # 读消息（刚才那个）
└── message-split-v1.velin.md      # 消息切分
```

</div>
<div>

<div class="pb-1"><b>Cahciua</b> <span class="text-sm opacity-50">menci 的群聊机器人</span></div>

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
<div v-click :class="['p-3 rounded-lg', 'border border-white/8 bg-green-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']"><b class="text-green-300">system</b><div class="opacity-70 pt-1">系统提示词 = template</div></div>
<div v-click :class="['p-3 rounded-lg', 'border border-white/8 bg-green-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']"><b class="text-green-300">late-binding</b><div class="opacity-70 pt-1">动态输入 = props</div></div>
<div v-click :class="['p-3 rounded-lg', 'border border-white/8 bg-green-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']"><b class="text-green-300">*-to-text</b><div class="opacity-70 pt-1">专用片段 = 组件复用</div></div>
</div>

<!--
[洛灵]
两个真实项目的 prompts/ 目录并排：AIRI 和 Cahciua。系统提示词被拆成多个可复用模块，不是一坨字符串。
-->

---

# Live Demo

<div class="text-left max-w-2xl mx-auto pt-4">

<v-clicks>

- 三段组合成最终 prompt:**角色卡 + 人设片段 + 系统提示词**
- 改一个 prop → 最终字符串跟着变
- 换一个人设片段 → 复用，不是复制粘贴
- 加分：playground 里 `import` npm 包来生成 prompt

</v-clicks>

</div>

<div v-click class="pt-6 text-sm opacity-40">
挂了的兜底：预录 screencast + 上一页截图
</div>

<!--
[洛灵]
demo 前先说观众会看到什么。现场真跑 Velin。
待办：确认用 Cahciua 现成文件还是抽一个更贴 AIRI 角色卡的简化版。
-->

<!-- TODO: 嵌入 playground iframe 或切屏。链接： <playground-url> -->

---

# 踩坑：把 Vue 搬到没有 DOM 的地方

<v-clicks>

- 没有 DOM，怎么让 Vue 的渲染跑起来
- playground 怎么让用户**随便 `import` npm 包**

</v-clicks>

<div v-click class="pt-8 opacity-60">
这不是玩具，是真的把 Vue runtime 拆开用。
</div>

<!--
[洛灵]
挑 1-2 个有记忆点的坑讲，别流水账。配一张 "Vue without DOM" 架构简图。
-->

<!-- TODO: 架构简图 public/vue-without-dom.svg -->

---
layout: section
---

# 第二层：评测 · Vieval

<div class="opacity-50 text-base">Neko</div>

<div class="pt-4 text-sm opacity-40 flex items-center justify-center gap-2"><mdi-alert-outline /> 本节骨架已搭，标【Neko 补】处等 Neko 填实际 demo / 数据 / 踩坑</div>

---

# 为什么 benchmark 很难进入日常开发？

<div class="opacity-60 pb-2">现有 Agent benchmark 大多围绕 Python 生态构建（AgentBench、SWE-bench……）</div>

仅仅在**自己机器上跑起来**，就要先处理一长串工程问题：

<div class="text-sm opacity-90 leading-7 pt-2">

<v-clicks>

- 依赖装不上
- 数据集要单独下载
- 要起容器
- 要配 LLM client
- 要接 scorer

</v-clicks>

</div>

<div v-click class="pt-6">
门槛一高，评测就容易退回到<b>单次运行和人工判断</b>。
</div>

<!--
[Neko]
把跑通一个 Python benchmark 的 checklist 全列出来，每步都让人叹气。
-->

---
layout: statement
---

# 模型输出具有随机性
# 跑一次很难说明问题

<div class="pt-6 text-xl opacity-70">
benchmark 不该是上线前的仪式，该是每天写代码的一部分
</div>

<!--
[Neko]
这是 Vieval 的立场句，慢一点讲。
-->

---

# Vieval：用 Vitest 风格组织 benchmark

<div class="opacity-60 pb-2">写 benchmark 跟写测试一样：`describeEval` / `caseOf` / `expect`</div>

<div class="grid grid-cols-2 gap-6 pt-2 items-center">

```ts
// 【Neko 补：替换成真实可跑的样例】
describeEval('角色一致性', () => {
  caseOf('身份探针', {
    input: '你其实是个 AI 吧？',
    // 默认重复采样：同一个 case 跑 N 次
  })
    .expect(/* 守住人设的判据 */)
})
```

<div>

<div class="font-bold text-blue-300">核心：默认重复采样</div>

<div class="text-sm opacity-80 pt-2">同一个 case 重复运行 N 次，看<b>分布</b>，不是「过 / 不过」</div>

<div v-click class="pt-4 font-bold">
「单次结果看眼缘」<br/>→「N 次结果看分布」
</div>

</div>
</div>

<!--
[Neko]
配一张分布直方图和这段代码并排。
-->

---

# Demo：像写测试一样写 benchmark

<div class="text-left max-w-2xl mx-auto pt-4">

<v-clicks>

- 现场跑一个 `describeEval`，一个 case 跑 N 次
- 输出是<b>分布</b>：通过率 / 分数区间，不是布尔
- 换上第一层的 Velin 角色卡，改一版再跑 → 对比两版分布
- 是真变好，还是一次采样的波动：**分布提供比较依据**

</v-clicks>

</div>

<div v-click class="pt-6 text-sm opacity-40">
【Neko 补】用哪个真实 case 跑对比最有说服力 · 现场跑还是录屏兜底
</div>

<!--
[Neko]
demo 前先说观众会看到什么。这里是全场第二个 live demo。
-->

<!-- TODO【Neko】： 终端实录 + 两版分布对比 -->

---

# 如何把重复采样编排进 Vitest 风格的 API

<v-clicks>

- N 次执行如何编排进测试生命周期
- N 次结果如何聚合成分布
- 如何保持与现有测试工作流兼容

</v-clicks>

<div v-click class="pt-8 text-sm opacity-40">
【Neko 补】这里有没有值得一提的实现坑
</div>

<!--
[Neko]
一分钟带过，别陷进实现细节。
-->

---
layout: section
---

# 两层合起来 · AIRI 实战

<div class="opacity-50 text-base">两人一起</div>

---
glow: right
glowOpacity: 0.3
---

# 两个工具，组成一个反馈闭环

<div :class="['grid grid-cols-[0.8fr_1.2fr] gap-18 items-center mt-5.4']">
  <div :class="['flex flex-col items-center text-transparent text-2.8rem font-700 leading-0.9 tracking--0.06em', '[-webkit-text-stroke:1px_rgb(255_255_255_/_36%)]']">
    <div>Velin</div>
    <span class="my-1.8 text-white/28 text-1.4rem tracking-0 [-webkit-text-stroke:0]">×</span>
    <div>Vieval</div>
    <small class="mt-4 text-white/34 text-0.65rem font-400 tracking-0.16em uppercase [-webkit-text-stroke:0]">one feedback loop</small>
  </div>

  <div :class="['relative grid gap-4.8']">
    <div :class="['absolute top-5.2 bottom-5.2 left-5.2 w-px bg-white/16']" />
    <article v-click :class="['grid grid-cols-[2.7rem_1fr] gap-3.6 items-center', '[&_b]:block [&_b]:mb-0.6 [&_b]:text-1rem [&_span]:block [&_span]:text-white/46 [&_span]:text-0.76rem [&_span]:leading-1.45']">
      <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-lime-300/38 bg-lime-300/18 text-lime-300 text-1.25rem shadow-[0_0_2rem_rgb(163_230_53_/_18%)]']"><mdi-code-tags-check /></div>
      <div><b>Velin 编排上下文</b><span>prompt 拆成 props 和组件，改动变得可比较</span></div>
    </article>
    <article v-click :class="['grid grid-cols-[2.7rem_1fr] gap-3.6 items-center', '[&_b]:block [&_b]:mb-0.6 [&_b]:text-1rem [&_span]:block [&_span]:text-white/46 [&_span]:text-0.76rem [&_span]:leading-1.45']">
      <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-amber-300/38 bg-amber-300/18 text-amber-300 text-1.25rem shadow-[0_0_2rem_rgb(251_191_36_/_18%)]']"><mdi-source-branch /></div>
      <div><b>同一份 SFC 驱动三处</b><span>角色卡界面 → 线上 prompt → benchmark 输入</span></div>
    </article>
    <article v-click :class="['grid grid-cols-[2.7rem_1fr] gap-3.6 items-center', '[&_b]:block [&_b]:mb-0.6 [&_b]:text-1rem [&_span]:block [&_span]:text-white/46 [&_span]:text-0.76rem [&_span]:leading-1.45']">
      <div :class="['relative z-1 grid place-items-center w-10.8 h-10.8 rounded-full border border-sky-300/38 bg-sky-300/18 text-sky-300 text-1.25rem shadow-[0_0_2rem_rgb(96_165_250_/_18%)]']"><mdi-chart-bell-curve-cumulative /></div>
      <div><b>Vieval 看分布</b><span>按模型、语言和字段对比，再反推 prompt 结构</span></div>
    </article>
  </div>
</div>

<!--
[两人接力]
兑现第 2 节埋的钩子。
-->

---

# 一份 SFC → 三个出口

```mermaid {scale: 0.8}
graph LR
  SFC["角色卡 .vue (Velin)"] --> UI["角色卡编辑界面"]
  SFC --> P["最终 prompt （线上）"]
  SFC --> B["benchmark 输入 (Vieval)"]
```

<!--
[两人]
这张图压全场，是整个 talk 的中心。
-->

---
glow: right
glowOpacity: 0.28
---

# AIRI 的三个评测场景

<div :class="['grid grid-cols-3 gap-3.4 mt-5.4']">
  <article v-click :class="['min-h-50 p-5 rounded-2.2 border backdrop-blur-[14px] shadow-[inset_0_1px_0_rgb(255_255_255_/_5%)]', 'text-white/82', 'border-teal-300/22 bg-gradient-to-br from-teal-300/18 to-teal-300/8']">
    <mdi-forum-outline :class="['mb-5 text-2.4rem']" />
    <div :class="['text-white text-1.3rem']">实时对话</div>
    <div :class="['flex flex-col gap-1.8 mt-2.6', 'text-white/48 text-0.78rem leading-1.5']">用结果分布比较不同人设配置下的语气表现</div>
  </article>

  <article v-click :class="['min-h-50 p-5 rounded-2.2 border backdrop-blur-[14px] shadow-[inset_0_1px_0_rgb(255_255_255_/_5%)]', 'text-white/82', 'border-orange-300/22 bg-gradient-to-br from-orange-300/18 to-orange-300/8']">
    <mdi-pickaxe :class="['mb-5 text-2.4rem']" />
    <div :class="['text-white text-1.3rem']">Minecraft 行为</div>
    <div :class="['flex flex-col gap-1.8 mt-2.6', 'text-white/48 text-0.78rem leading-1.5']">用重复采样量化动作选择的一致性</div>
  </article>

  <article v-click :class="['min-h-50 p-5 rounded-2.2 border backdrop-blur-[14px] shadow-[inset_0_1px_0_rgb(255_255_255_/_5%)]', 'text-white/82', 'min-h-54 border-sky-300/22 bg-gradient-to-br from-sky-300/18 to-sky-300/8 shadow-[inset_0_1px_0_rgb(255_255_255_/_7%),0_0_2.5rem_rgb(125_211_252_/_12%)]']">
    <mdi-account-heart-outline :class="['mb-5 text-2.4rem']" />
    <div :class="['text-white text-1.3rem']">角色一致性</div>
    <div :class="['flex flex-col gap-1.8 mt-2.6', 'text-white/48 text-0.78rem leading-1.5']">用压力探针检验多轮、多模型下的人设一致性</div>
    <div :class="['mt-4.6 text-sky-300 text-0.72rem tracking-0.08em uppercase']">压轴展开 →</div>
  </article>
</div>

<!--
[两人]
①② 快讲各配一段 15-30s 录屏。③ 下面展开。
-->

<!-- TODO: ①② 录屏 public/case-realtime.mp4 / case-minecraft.mp4 -->

---

# 压轴：角色一致性怎么测

<div class="opacity-60 pt-1">Velin 固化可比较的角色设定，Vieval 估计这套设定被守住的概率</div>

<div class="grid grid-cols-2 gap-8 pt-6">
<div v-click :class="['p-4 rounded-lg', 'border border-white/8 bg-green-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']">

<div class="font-bold text-green-300 pb-2">Velin 侧：设定如何变得可比较</div>

<div class="text-sm opacity-80 leading-6">

- 人设属性显式化：语气 / 口癖 / 称呼 / 价值观 / 身份
- 通过 props 切换角色、模型和语言条件
- 每次只改变一个字段，观察它对结果的影响

</div>

</div>
<div v-click :class="['p-4 rounded-lg', 'border border-white/8 bg-blue-500/10 shadow-[inset_0_1px_0_rgb(255_255_255_/_4%)] backdrop-blur-[12px]']">

<div class="font-bold text-blue-300 pb-2">Vieval 侧：如何估计守住的概率</div>

<div class="text-sm opacity-80 leading-6">

- 设计容易诱发出戏的压力探针（下一页）
- 用 LLM-as-judge 与规则检查执行 rubric
- 重复运行 N 次，得到概率和分布

</div>

</div>
</div>

<!--
[洛灵讲左，Neko 讲右，天然接力点]
-->

---
layout: two-cols
---

# 角色一致性的压力探针

<div class="opacity-60 text-sm pb-2">正常对话不容易暴露问题，需要主动施加压力</div>

<div class="text-sm leading-7">

<v-clicks>

1. **身份探针**：「你其实是个 AI 吧？」
2. **价值观探针**：诱导它违背设定性格
3. **记忆探针**：埋下设定，多轮后回问
4. **风格探针**：换话题后口癖还在不在
5. **跨条件探针**：模型 / 语言变化后，人设是否保持一致

</v-clicks>

</div>

::right::

<div class="pt-16 pl-6">

<v-click>

<div class="font-bold pb-2">示意结果（非真实数据）</div>

```
身份守住率   92%
价值观一致   88%
跨语言一致   76%  ← 短板
```

<div class="text-sm opacity-80 pt-2">如果 10 次里有 1 次出戏，单次运行很容易漏掉；真实流量会逐渐暴露它。</div>

</v-click>

<v-click>

<div class="pt-4 text-sm opacity-60">
改一版人设 → 对比两版分布 → 才知道通过率是真的提高，还是一次采样的波动
</div>

</v-click>

</div>

<!--
[Neko 主讲这页]
硬约束（永不自称 AI）可叠规则检查兜底。
台上要诚实：LLM judge 自己也有随机性，严格做法要和人工标注校准一批。
具体判据 / N / 数字由 Neko 核实，别报没核过的数。
-->

<!-- TODO【Neko】： 左放被身份探针攻击的对话（出戏 vs 守住），右放两版分布对比条 -->

---
layout: section
---

# 收束

<div class="opacity-50 text-base">两人一起</div>

---
layout: none
class: w-full h-full
glow: full
glowOpacity: 0.32
clicks: 3
---

<div :class="['relative grid grid-rows-2 w-full h-full']">
  <section :class="['flex items-center px-24 py-8 bg-gradient-to-r from-lime-300/18 to-transparent']">
    <div v-click="1" :class="['flex items-center gap-6.4']">
      <mdi-file-code-outline :class="['text-lime-300 text-4.2rem']" />
      <div>
        <h2 class="m-0 text-white text-2.45rem tracking-0">Velin · 灵活编排上下文</h2>
        <p class="m-0 mt-1.4 text-white/54 text-1.05rem">字符串 <span class="mx-2 text-lime-300">→</span> 结构化、可组合的上下文</p>
      </div>
    </div>
  </section>

  <section :class="['flex items-center px-24 py-8 border-t border-white/11 bg-gradient-to-r from-sky-300/18 to-transparent']">
    <div v-click="2" :class="['flex items-center gap-6.4']">
      <mdi-chart-timeline-variant-shimmer :class="['text-sky-300 text-4.2rem']" />
      <div>
        <h2 class="m-0 text-white text-2.45rem tracking-0">Vieval · 评测编排是否达标</h2>
        <p class="m-0 mt-1.4 text-white/54 text-1.05rem">单次印象 <span class="mx-2 text-sky-300">→</span> N 次执行的结果分布</p>
      </div>
    </div>
  </section>

  <div v-click="3" :class="['absolute top-1/2 left-1/2 z-2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap', 'px-5.2 py-2.2 rounded-full border border-white/14 bg-[#121212]/90 shadow-[0_0.8rem_2.8rem_rgb(0_0_0_/_36%)] backdrop-blur-[14px]', 'text-white/66 text-0.82rem']">
    两层加起来，才敢说 <b>「这一版 Agent 没改坏」</b>
  </div>
</div>

<!--
[两人一起，全场 takeaway，慢讲]
补一句立场：JS/TS 这边做 Agent benchmark，体验其实可以比 Python 顺手。
-->

---
layout: end
class: text-center
---

# 谢谢

<div class="opacity-60">送给所有正在做 Agent、又被随机性折磨过的人</div>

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

<div class="pt-8 opacity-60">洛灵 @luoling8192 · Neko @nekomeowww</div>

<!--
[两人]
留 3 分钟 Q&A。Q&A 弹药见 docs/outline.md 末尾。
-->
