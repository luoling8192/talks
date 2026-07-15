<script setup lang="ts">
interface EcosystemProjectBase {
  name: string
  capability: string
  description: string
  color: string
}

interface LogoProject extends EcosystemProjectBase {
  visual: 'logo'
  logo: string
  logoShape: 'square' | 'wordmark'
}

interface IconProject extends EcosystemProjectBase {
  visual: 'icon'
  icon: string
}

type EcosystemProject = LogoProject | IconProject

const coreProjects: readonly EcosystemProject[] = [
  {
    name: 'Velin',
    capability: '组件化提示词编排',
    description: '👩‍💻✍️ Prompt orchestration with Vue/React components. Compatible on any Node.js/browser runtime.',
    color: '#183f34',
    visual: 'logo',
    logo: '/ecosystem/velin-logo.svg',
    logoShape: 'square',
  },
  {
    name: 'Vieval',
    capability: '智能体评测框架',
    description: '🧪💥 Evaluation framework based on Vitest, the testing framework you are familiar with, for agents, models, and more.',
    color: '#412d50',
    visual: 'logo',
    logo: '/ecosystem/vieval-logo.png',
    logoShape: 'square',
  },
  {
    name: 'xsAI',
    capability: '轻量人工智能工具包',
    description: '🤖💬 extra-small AI SDK.',
    color: '#28516a',
    visual: 'icon',
    icon: 'i-twemoji:feather',
  },
  {
    name: 'AUV',
    capability: '操作系统自动化编排',
    description: '📱🐭 Application Use Via, a unified orchestration layer of OS automation with 0 token cost.',
    color: '#554125',
    visual: 'logo',
    logo: '/ecosystem/auv-logo-light.svg',
    logoShape: 'square',
  },
  {
    name: 'AIRI',
    capability: '虚拟角色智能体平台',
    description: '💖🧸 Self hosted, you-owned Grok Companion, a container of souls of waifu, cyber livings to bring them into our worlds, wishing to achieve Neuro-sama\'s altitude. Capable of realtime voice chat, Minecraft, Factorio playing. Web / macOS / Windows supported.',
    color: '#542e3a',
    visual: 'logo',
    logo: '/ecosystem/airi-logo.svg',
    logoShape: 'wordmark',
  },
] as const

const extendedProjects: readonly IconProject[] = [
  {
    name: 'Wonderie',
    capability: '智能绘图辅助',
    description: 'Drawing, but assisted',
    color: '#8d3f78',
    visual: 'icon',
    icon: 'i-twemoji:sparkles',
  },
  {
    name: 'alint',
    capability: '智能代码意图检查',
    description: '🤖🤮 Hate the yuck codes that agents generated? Try `alint`, a ESLint like toolchain for intent driven code check, freeze your skills, AGENTS.md to lint rules',
    color: '#3d6e61',
    visual: 'icon',
    icon: 'i-twemoji:face-vomiting',
  },
  {
    name: 'eventa',
    capability: '类型安全事件工具',
    description: '🫵👂 Events are all you need. Truly type-safe event driven toolbox, define it everywhere, use it anywhere, best for Web Worker/WebSocket/Electron IPC/RPC',
    color: '#9a572f',
    visual: 'icon',
    icon: 'i-twemoji:ear',
  },
  {
    name: 'gpuu',
    capability: '网页图形计算工具',
    description: '👁️🧰 A set of utility tools to work with WebGPU.',
    color: '#4f618b',
    visual: 'icon',
    icon: 'i-twemoji:eye',
  },
  {
    name: 'hf-inspector',
    capability: '模型缓存可视检查',
    description: '🤗🧐 Where are my HuggingFace downloaded models? What are they? Use this Web based tool to find out!',
    color: '#8b6b27',
    visual: 'icon',
    icon: 'i-twemoji:face-with-monocle',
  },
  {
    name: 'hfup',
    capability: '模型空间部署工具',
    description: '🤗🧑‍🚀 A collection of tools to help you deploy, bundle HuggingFace Spaces and related assets with ease.',
    color: '#356d86',
    visual: 'icon',
    icon: 'i-twemoji:astronaut',
  },
  {
    name: 'injeca',
    capability: '函数式依赖注入',
    description: '💉📦 Pure functional programming based dependency injection (DI) for TypeScript, without any classes, inspired by uber/fx in Go',
    color: '#85494d',
    visual: 'icon',
    icon: 'i-twemoji:syringe',
  },
  {
    name: 'ortts',
    capability: '本地语音合成服务',
    description: '𖣘🔊 Simple and Easy-to-use local TTS inference server, Powered by ONNX Runtime',
    color: '#566d33',
    visual: 'icon',
    icon: 'i-twemoji:speaker-high-volume',
  },
  {
    name: 'unspeech',
    capability: '全能语音合成服务',
    description: '🗣️🔊 Your Text-to-Speech Services, All-in-One.',
    color: '#674b82',
    visual: 'icon',
    icon: 'i-twemoji:speaking-head',
  },
  {
    name: 'xsai-transformers',
    capability: '浏览器模型推理',
    description: '🤗💬 Transformers.js provider for xsAI. Running Embedding, Whisper, and LLMs right in your browser!',
    color: '#327077',
    visual: 'icon',
    icon: 'i-twemoji:robot',
  },
] as const

function projectId(project: EcosystemProject) {
  return `moeru-ecosystem-${project.name.toLowerCase()}`
}
</script>

<template>
  <section class="ecosystem" aria-label="Moeru AI 项目生态">
    <div class="ecosystem-grid ecosystem-grid--core">
      <article
        v-for="(project, index) in coreProjects"
        :id="projectId(project)"
        :key="project.name"
        class="project-tile project-tile--core"
        :style="{ '--tile-color': project.color }"
        :title="project.description"
        :aria-describedby="`${projectId(project)}-description`"
      >
        <span class="atomic-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>

        <div class="core-mark" aria-hidden="true">
          <img
            v-if="project.visual === 'logo'"
            :src="project.logo"
            alt=""
            class="project-logo"
            :class="`project-logo--${project.logoShape}`"
          >
          <span v-else class="project-icon project-icon--core" :class="project.icon" />
        </div>

        <div class="project-copy">
          <strong class="repo-name repo-name--core">{{ project.name }}</strong>
          <span class="capability">{{ project.capability }}</span>
        </div>

        <span :id="`${projectId(project)}-description`" class="visually-hidden">
          {{ project.name }}，{{ project.capability }}。{{ project.description }}
        </span>
      </article>
    </div>

    <div class="ecosystem-grid ecosystem-grid--extended">
      <article
        v-for="(project, index) in extendedProjects"
        :id="projectId(project)"
        :key="project.name"
        class="project-tile project-tile--extended"
        :style="{ '--tile-color': project.color }"
        :title="project.description"
        :aria-describedby="`${projectId(project)}-description`"
      >
        <span class="atomic-number" aria-hidden="true">{{ String(coreProjects.length + index + 1).padStart(2, '0') }}</span>
        <span class="project-icon" :class="project.icon" aria-hidden="true" />
        <strong class="repo-name repo-name--extended">{{ project.name }}</strong>
        <span class="capability capability--extended">{{ project.capability }}</span>
        <span :id="`${projectId(project)}-description`" class="visually-hidden">
          {{ project.name }}，{{ project.capability }}。{{ project.description }}
        </span>
      </article>
    </div>
  </section>
</template>

<style scoped>
.ecosystem {
  container: ecosystem / inline-size;
  display: grid;
  width: min(100%, 62rem);
  gap: 0.55rem;
  margin-inline: auto;
  color: #fff;
}

.ecosystem-grid {
  display: grid;
  min-width: 0;
  gap: 0.55rem;
}

.ecosystem-grid--core {
  grid-template-columns: repeat(5, minmax(0, 1fr));
  grid-auto-rows: 12.8rem;
}

.ecosystem-grid--extended {
  grid-template-columns: repeat(10, minmax(0, 1fr));
  grid-auto-rows: 8.4rem;
}

.project-tile {
  position: relative;
  min-width: 0;
  overflow: hidden;
  background: var(--tile-color);
  border-radius: 0.5rem;
}

.project-tile--core {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  padding: 1rem;
}

.project-tile--extended {
  display: grid;
  grid-template-rows: 2.75rem minmax(2.3rem, auto) 1fr;
  align-items: start;
  padding: 0.65rem 0.55rem 0.55rem;
}

.atomic-number {
  position: absolute;
  top: 0.5rem;
  right: 0.55rem;
  color: rgb(255 255 255 / 46%);
  font: 600 0.64rem/1 var(--slidev-code-font-family, ui-monospace, monospace);
  letter-spacing: 0;
}

.core-mark {
  display: grid;
  min-height: 0;
  place-items: center;
  padding: 0.25rem 0.2rem 0.7rem;
}

.project-logo {
  display: block;
  max-width: 100%;
  max-height: 5.2rem;
  object-fit: contain;
}

.project-logo--square {
  width: 4.8rem;
  height: 4.8rem;
}

.project-logo--wordmark {
  width: 100%;
  height: 3.35rem;
}

.project-icon {
  display: block;
  width: 2.35rem;
  height: 2.35rem;
}

.project-icon--core {
  width: 4.5rem;
  height: 4.5rem;
}

.project-copy {
  display: grid;
  min-width: 0;
  gap: 0.2rem;
}

.repo-name {
  min-width: 0;
  color: #fff;
  font-weight: 750;
  letter-spacing: 0;
}

.repo-name--core {
  font-size: 1.16rem;
  line-height: 1.12;
}

.repo-name--extended {
  display: flex;
  min-height: 2.3rem;
  align-items: center;
  overflow-wrap: anywhere;
  font-size: 0.72rem;
  line-height: 1.05;
}

.capability {
  color: rgb(255 255 255 / 82%);
  font-size: 0.72rem;
  line-height: 1.3;
  letter-spacing: 0;
}

.capability--extended {
  align-self: end;
  font-size: 0.65rem;
  line-height: 1.22;
}

.project-tile:hover {
  filter: brightness(1.08);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@container ecosystem (max-width: 52rem) {
  .ecosystem-grid,
  .ecosystem {
    gap: 0.4rem;
  }

  .ecosystem-grid--core {
    grid-auto-rows: 11.5rem;
  }

  .ecosystem-grid--extended {
    grid-auto-rows: 7.8rem;
  }

  .project-tile--core {
    padding: 0.8rem;
  }

  .project-tile--extended {
    padding-inline: 0.42rem;
  }

  .repo-name--core {
    font-size: 1rem;
  }

  .repo-name--extended {
    font-size: 0.65rem;
  }

  .capability--extended {
    font-size: 0.65rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-tile:hover {
    filter: none;
  }
}
</style>
