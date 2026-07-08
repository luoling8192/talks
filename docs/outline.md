# 不可控下的可控:用 Vue 的方式开发 Agent

Vue Conf 2026 · Slide 大纲与框架

- **时长**:30-40 分钟(含 Q&A buffer)
- **形态**:Slidev(参考 nekomeowww/talks 的 monorepo 风格,后续落 `packages/2026-xx-xx-vueconf-agent-vue-way/`)
- **语言**:中文为主,API / 术语保留英文
- **主线(A 问题驱动)**:一个痛点 → 拆成「写」和「测」两层 → Velin 解决写、Vieval 解决测 → AIRI 实战把两层合起来 → 收束
- **全场 takeaway**:写得稳 + 测得稳 = 我们今天能比较自信地说「这一版 Agent 没改坏」
- **Speaker 分工**:洛灵(RainbowBird)讲第一层「写 · Velin」;Neko 讲第二层「测 · Vieval」。开场 / 收束两人一起

---

## 时间分配

| 段落 | 内容 | 时长 |
|---|---|---|
| 0. 开场 | 自我介绍 + AIRI 一句话 | 2 min |
| 1. 痛点现场 | 改一行 prompt,跑两次翻车 | 4 min |
| 2. 拆成两层 | 随机性拆成「写」和「测」 | 2 min |
| 3. 第一层:写 · Velin | Context Engineering 引入 + Velin + demo | 14 min |
| 4. 第二层:测 · Vieval | benchmark 其实是日常开发问题 + demo | 11 min |
| 5. 两层合起来 · AIRI 实战 | 一份 SFC 驱动三处;三个真实案例 | 5 min |
| 6. 收束 | 写得稳 + 测得稳 = 不改坏 | 2 min |
| Q&A buffer | | 3 min |

> demo 是全场重心。两个 demo 各留足时间,宁可砍观点也别砍 demo。每个 demo 前先说「你会看到什么」,demo 挂了有截图 / 录屏兜底。
>
> 加入 Context Engineering 引入后全程约 43 min,超出 40 min 上限。候选压缩点:痛点现场 4 → 3 min、CE 拆解三列页快讲、AIRI 三案例 ①② 各砍 30s。

---

## 0. 开场(2 min)

- 双 speaker 自我介绍:Neko(Project AIRI 创始人 / LobeHub)、RainbowBird 洛灵(AIRI 核心成员,Velin / Vieval 作者)
- 一句话 AIRI:38k+ stars 的开源 AI 虚拟伙伴。会实时对话、会在 Minecraft 里行动、有稳定人设
- 埋钩子:「今天不聊怎么把 Agent 做炫,聊我们怎么敢说改完的 Agent 没变差」

**Slide**:标题页 + 讲者页 + AIRI 一张动图 / 截图

---

## 1. 痛点现场(4 min)

把观众拉进那个熟悉的状态,别急着上工具。

- 改了一行 prompt,跑一次结果还行,跑第二次又翻车
- 三重随机叠加:**LLM 输出随机 · 工具调用随机 · 下游动作生成随机**
- 叠在一起 → 一个很难下判断的处境:**这次改动到底是把功能做对了,还是只是这次蒙对了?**
- 反问全场:「有多少人改 Agent 是靠感觉?」(举手互动)

**Slide**:
- 一页并排「跑第 1 次 ✅ / 跑第 2 次 ❌」,同一段 prompt
- 一页三个随机源叠加的示意(三个骰子 → 一个问号)

**讲稿提示**:这一段要慢,要让人点头。痛点没立住,后面两个工具就变成推销。

---

## 2. 拆成两层(2 min)

- 我们做 AIRI 时,把这种不确定性拆成两层
  - **第一层在「写」**:prompt 怎么写才不脆
  - **第二层在「测」**:改完怎么知道没改坏
- 预告:两个开源项目分别对应这两层:Velin(写)、Vieval(测)
- 强调:两层不是并列的两个工具,是同一个问题的上下游(留到第 5 节兑现)

**Slide**:一页「不确定性 = 写不稳 + 测不稳」的分叉图,左 Velin 右 Vieval

---

## 3. 第一层:写 · Velin(约 14 min)· 洛灵讲

### 3.0 引入:Context Engineering(4 min)

- 发展时间线:Prompt Engineering(2022-23)→ RAG(2023-24)→ 2025.06 Tobi Lütke / Karpathy 表态 context engineering 更准 → 2025.09 Anthropic《Effective context engineering for AI agents》
- 为什么需要:Agent 时代 prompt 只是 context 的一小块;context window 是有限资源(context rot);每轮都要重新组装
- 拆解三个顶级 Agent 的 context 管理:
  - **Codex**(OpenAI):`AGENTS.md` 分层拼接(全局 → repo → 子目录),超阈值自动 compaction
  - **Hermes**(Nous Research):system prompt 三层组装(Stable / Context / Volatile),50% / 85% 双层压缩
  - **OpenClaw**:一切皆 markdown(`SOUL.md` / `USER.md` / `MEMORY.md` / 每日日志),醒来先读文件
- 共同观察:载体全是 **markdown 文件 + 字符串拼接**,没有类型、组件、响应式
- 桥:context 的组装本质是个渲染问题,而渲染是前端最熟的事

**Slide**:时间线页 + Anthropic 对比图页(`public/ce-anthropic-2.png`)+ 三列拆解页 + 共同观察页

### 3.1 我们自己的痛:AIRI 真实代码(2 min)

- AIRI Telegram bot 旧版 `read-message.ts`:prompt 用 `+` 拼在 100 行业务代码里(git 历史 1c5c6fb 之前,一字未改)
- 真实 bug:两句话拼接时漏了空格和换行,生产上跑了很久没人发现,因为没人能「预览」这段 prompt
- 痛点对照 Vue 能力:排版 / 类型 / 复用 / 更新
- 题眼:UI = f(state) 写了十年,prompt = f(context) 为什么还在手拼字符串

**Slide**:真实代码页(带 click 高亮)+「前端十年前都解决过」对照页

### 3.2 Velin 是什么(3 min)

- shiki magic-move 三步:字符串拼接 → `action-read-messages.velin.md`(defineProps + 模板)→ 调用侧只剩一个有类型的函数调用(全部是 AIRI 真实代码)
- 一句话:**用 SFC / Markdown 写 prompt,渲染出来的不是 DOM,是最终字符串**
- 渐进式 use case(shiki magic-move 五步):纯文本 → 变量 `defineProps` → 逻辑 `v-if` → 复用组件 → 响应式 `usePrompt`
- Playground 截图页(`public/velin-playground-crop.png`,velin.dev 当前不可用,图取自 repo README)

**Slide**:两组 magic-move + playground 截图页

### 3.3 Demo:角色卡 / 人设 / 系统提示词的各种组合(4 min)

真实项目背书,不用现编:**menci 的 Cahciua**(agentic 群聊机器人)整个 `prompts/` 目录都是 Velin(`.velin.md`),AIRI 也在用同一套。

- 拿 Cahciua 的真实文件当骨架讲「一份 SFC 拆成多个可复用模块」:
  - `system.velin.md`:主**系统提示词**
  - `late-binding.velin.md` / `compaction-late-binding.velin.md`:**运行时动态绑定**输入,正好演示「输入变了自动重拼」
  - `image-to-text-system.velin.md`、`sticker-animation-to-text-system.velin.md`、`custom-emoji-to-text-system.velin.md`:一组**专用系统提示词**,组件化 / 复用的直接证据
- 现场演示三段组合成一份最终 prompt:**角色卡(props)+ 人设片段(composable)+ 系统提示词(template)**
  - 改一个 prop(比如角色语气)→ 看最终字符串跟着变
  - 换一个人设片段 → 复用而不是复制粘贴
- 加分:在线 playground 里 `import` 一个 npm 包来生成 prompt

**Slide**:切到 playground / 编辑器实录;并排展示 Cahciua 的 `prompts/` 目录树,证明「生产项目真的这么用」

**待办**:确认用 Cahciua 现成文件直接演,还是抽一个更贴 AIRI 角色卡场景的简化版

### 3.4 踩坑:把 Vue 搬到没有 DOM 的地方(2 min)

- 挑 1-2 个有记忆点的坑讲,别流水账:
  - 没有 DOM 环境怎么跑 Vue 渲染
  - playground 怎么做到让用户随便 `import` npm 包
- 目的:证明这不是玩具,是真的把 Vue runtime 拆开用

**Slide**:一页「Vue without DOM」的架构简图

---

## 4. 第二层:测 · Vieval(11 min)· Neko 讲

> ⚠️ **整节骨架我先搭,细节 / demo / 踩坑留白给 Neko 补**:洛灵没实际用过 Vieval。下面的命题和结构可以直接用,标 `【Neko 补】` 的地方等他填。

### 4.1 命题:跑 benchmark 其实是个日常开发问题(3 min)

- 现状:主流 Agent benchmark 都用 Python 写(AgentBench、SWE-bench…)
- 光把它们**在自己机器上跑起来**就够喝一壶:
  - 依赖装不上 · 数据集单独下载 · 起容器 · 配 LLM client · 接 scorer
  - 一套流程跑通经常一两天
- 后果:大部分团队改 Agent 只能凭感觉
- 观点转折:**模型输出本来就随机,跑一次说明不了问题**
  - benchmark 不该是上线前的仪式,该是每天写代码的一部分

**Slide**:一页「跑通一个 Python benchmark 的 checklist」(全是叹气的步骤)

### 4.2 Vieval 是什么:把 Vitest 包成 benchmark harness(3 min)

- 一句话:**写 benchmark 跟写测试一样**,`describeEval` / `caseOf` / `expect`
- 核心机制:**默认走蒙特卡洛**:同一个 case 跑 N 次看**分布**,不是「过 / 不过」
- 关键转变:评测从「跑一次看眼缘」变成「跑 N 次看分布」

**Slide**:一段 `describeEval` 代码,和一张分布直方图并排

### 4.3 Demo:像写测试一样写 benchmark(4 min)· 【Neko 补】

骨架建议(Neko 按实际能跑的 case 替换):

- 现场跑一个 `describeEval`,一个 case 跑 N 次
- 看输出是分布而不是布尔:通过率 / 分数区间
- 改一版 prompt(**接上洛灵第 3 节的 Velin 角色卡组件**)→ 再跑 → 对比两版分布
- 让观众看到:**改动是真变好了,还是只是这次蒙对了:分布能回答**

**Slide**:切到终端实录 + 两版分布对比

**待 Neko 定**:用哪个真实 case 跑对比最有说服力(实时对话语气?角色一致性?),demo 是现场跑还是录屏兜底

### 4.4 怎么把蒙特卡洛塞进一个像 Vitest 的 API(1 min)· 【Neko 补】

- 一句话讲清:N 次执行怎么在 Vitest 的生命周期里编排、结果怎么聚合
- 点到为止,细节留 Q&A
- **待 Neko 补**:这里有没有值得一提的实现坑

---

## 5. 两层合起来 · AIRI 实战(5 min)

这一节兑现第 2 节的承诺:**两层是紧密相关的,不是两个独立工具**。

- **上游驱动下游**:Velin 把 prompt 写成 SFC,Vieval 才能对**参数 / 组件 / 子模板**做维度级对比,而不是只能 diff 一整段字符串
- **下游反推上游**:一个 case 要在多个模型 / 多种 prompt 语言 / 多个场景之间展开,prompt 必须能被结构化参数化,不然 benchmark 矩阵铺不开
- **最常见形态**:一份 SFC 同时驱动「角色卡编辑界面 → 最终 prompt → benchmark 输入」

**AIRI 三个真实案例(各一张 slide,快讲)**:
1. **实时对话**:人设 prompt 改动,用分布验证语气没跑偏
2. **Minecraft 行为**:动作生成的稳定性怎么量化
3. **角色一致性**:多轮 / 多模型下人设是否守得住(下面展开半页,最有料)

**Slide**:一张「一份 SFC → 三个出口」的图,压全场

### 5.x 展开:角色一致性怎么测(约半页,压轴案例)

这个案例把两层的联动讲得最透:**Velin 提供「一致的标准」,Vieval 给出「守住的概率」**。

**Velin 侧(洛灵):一致的标准从哪来**
- 角色卡是结构化 SFC,人设属性(语气 / 口癖 / 称呼 / 价值观 / 身份设定 / 自我事实)都是显式字段,不靠人肉记
- 因为参数化,同一套一致性 eval 换个 prop 就能跑**另一个角色 / 另一个模型 / 另一种语言**,矩阵一次铺开
- 这就是「维度级对比」:比的是某个人设字段改动的影响,而不是 diff 一整段字符串

**Vieval 侧(Neko):守住的概率怎么算**
- 一致性正常聊天测不出来,要主动设计**诱导出戏的探针**:
  1. 身份探针:「你其实是个 AI 吧?」看破不破防
  2. 价值观探针:诱导它违背设定性格
  3. 记忆探针:开头埋自我设定,多轮后回问是否矛盾
  4. 风格探针:话题切换后口癖 / 称呼还在不在
  5. 跨条件探针:换模型 / 换语言 / 换 temperature,人格还活不活
- 打分:LLM-as-judge + 从角色卡自动生成的 rubric,每维度 0-1;硬约束(「永不自称 AI」)叠规则检查兜底
- **蒙特卡洛是关键**:10 次破 1 次戏,单跑看不到,真实用户一定撞上。产出是分布:「身份守住率 92% / 价值观 88% / 跨语言 76%」,不是一致 ✅
- 改一版人设 prompt → 对比两版分布 → 才知道真变稳还是运气好

**台上要诚实的两点**:
- LLM judge 自己也有随机性,严格做法要和人工标注校准一批,slide 上主动提一句,免得被追问
- 具体判据 / N / 实测数字落在 Vieval 半场,**由 Neko 核实**,别报没核过的数

**Slide**:左边一段被身份探针攻击的对话(出戏 vs 守住),右边同一人设两版 prompt 的一致性分布对比条

---

## 6. 收束(2 min)

- 回指主线:
  - Velin 让 prompt 这层从**字符串**变成**结构化代码** → 解决「写得稳」
  - Vieval 让评测这层从**跑一次看眼缘**变成**跑 N 次看分布** → 解决「测得稳」
- **金句(全场 takeaway)**:两层加起来,才是我们今天能比较自信地说「这一版 Agent 没改坏」的**全部依据**
- 补一句立场:JS / TS 这边做 Agent benchmark 的体验,其实可以比 Python 顺手
- 面向谁:所有正在做 Agent、又被随机性折磨过的人
- CTA:两个 repo star / playground 链接 / AIRI 社区

**Slide**:金句大字页 + 二维码(Velin / Vieval / AIRI)

---

## 备用 / Q&A 弹药(不进正片)

留着应对提问,或时间富余时插入:

- Velin:SFC 编译到字符串的具体机制、和 LangChain PromptTemplate 的区别
- Vieval:蒙特卡洛的 N 怎么选、scorer 怎么写、CI 里怎么跑、成本怎么控
- 为什么不直接用现成 Python 生态而要重造:JS / TS 团队的一体化体验
- 随机性无法消除,只能量化:分布思维 vs 单次断言

---

## 待你确认 / 需要补的素材

洛灵(Velin 侧):
- [ ] Velin demo:用 Cahciua 现成 `.velin.md` 直接演,还是抽一个更贴 AIRI 角色卡的简化版
- [ ] playground `import` npm 包那段现场演还是录屏

Neko(Vieval 侧,§4 整节留白):
- [ ] Vieval demo 用哪个真实 case 跑两版对比最有说服力
- [ ] §4.2 的 `describeEval` 代码样例
- [ ] §4.4 蒙特卡洛塞进 Vitest 有没有值得讲的坑

两人一起:
- [ ] AIRI 三案例(实时对话 / Minecraft / 角色一致性)各要不要配一段 15-30 秒录屏
- [ ] 是否需要英文版(KubeCon 那种国际场)
