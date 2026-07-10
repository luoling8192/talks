<template>
  <div class="concept-reel" aria-label="从结构化 prompt 到可重复评测">
    <svg class="reel-symbols" aria-hidden="true">
      <defs>
        <symbol id="reel-prompt" viewBox="0 0 96 96">
          <path d="M24 14h32l16 16v52H24z" />
          <path d="M56 14v16h16M34 47h28M34 60h28M34 73h18" />
        </symbol>
        <symbol id="reel-braces" viewBox="0 0 96 96">
          <path d="M38 20c-9 0-12 5-12 13v7c0 6-3 9-9 9 6 0 9 3 9 9v7c0 8 3 13 12 13M58 20c9 0 12 5 12 13v7c0 6 3 9 9 9-6 0-9 3-9 9v7c0 8-3 13-12 13" />
        </symbol>
        <symbol id="reel-blocks" viewBox="0 0 96 96">
          <rect x="17" y="18" width="26" height="24" rx="4" />
          <rect x="53" y="18" width="26" height="24" rx="4" />
          <rect x="35" y="56" width="26" height="24" rx="4" />
          <path d="M30 42v7h36v-7M48 49v7" />
        </symbol>
        <symbol id="reel-message" viewBox="0 0 96 96">
          <path d="M18 22h60v43H43L27 77V65h-9z" />
          <path d="M31 37h34M31 50h23" />
        </symbol>

        <symbol id="reel-vue" viewBox="0 0 96 96">
          <path d="M15 20l33 58 33-58" />
          <path d="M31 20l17 30 17-30" />
        </symbol>
        <symbol id="reel-props" viewBox="0 0 96 96">
          <circle cx="25" cy="48" r="8" />
          <circle cx="71" cy="25" r="8" />
          <circle cx="71" cy="71" r="8" />
          <path d="M33 45l30-16M33 51l30 16" />
        </symbol>
        <symbol id="reel-template" viewBox="0 0 96 96">
          <path d="M39 22L18 48l21 26M57 22l21 26-21 26M53 17L43 79" />
        </symbol>
        <symbol id="reel-component" viewBox="0 0 96 96">
          <path d="M48 14l31 18v35L48 84 17 67V32z" />
          <path d="M17 32l31 18 31-18M48 50v34" />
        </symbol>

        <symbol id="reel-eval" viewBox="0 0 96 96">
          <path d="M18 16v64h64" />
          <path d="M27 65c9-1 13-7 19-18 6-12 12-18 20-18 6 0 10 4 13 8" />
          <circle cx="29" cy="64" r="3" />
          <circle cx="48" cy="44" r="3" />
          <circle cx="66" cy="29" r="3" />
        </symbol>
        <symbol id="reel-test" viewBox="0 0 96 96">
          <path d="M37 15v22L21 68c-4 7 1 13 9 13h36c8 0 13-6 9-13L59 37V15" />
          <path d="M33 51h30M33 15h30M37 37h22" />
        </symbol>
        <symbol id="reel-check" viewBox="0 0 96 96">
          <rect x="18" y="16" width="60" height="66" rx="6" />
          <path d="M31 36l6 6 11-13M55 36h12M31 58l6 6 11-13M55 58h12" />
        </symbol>
        <symbol id="reel-distribution" viewBox="0 0 96 96">
          <path d="M18 78h60M24 78V63M37 78V49M50 78V25M63 78V42M76 78V58" />
        </symbol>
      </defs>
    </svg>

    <div class="reel-window">
      <div class="reel-track reel-track-one">
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-prompt" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-braces" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-blocks" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-message" /></svg></div>
      </div>
    </div>

    <div class="reel-window">
      <div class="reel-track reel-track-two">
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-vue" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-props" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-template" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-component" /></svg></div>
      </div>
    </div>

    <div class="reel-window">
      <div class="reel-track reel-track-three">
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-eval" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-test" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-check" /></svg></div>
        <div class="reel-item"><svg viewBox="0 0 96 96"><use href="#reel-distribution" /></svg></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.concept-reel {
  display: flex;
  gap: 0.8rem;
  color: rgb(255 255 255 / 72%);
  filter: drop-shadow(0 1rem 3rem rgb(0 0 0 / 32%));
}

.reel-symbols {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.reel-window {
  width: 7rem;
  height: 7rem;
  overflow: hidden;
}

.reel-track {
  display: flex;
  flex-direction: column;
  will-change: transform;
  animation: reel-settle 1.15s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.reel-track-two {
  animation-duration: 1.45s;
  animation-delay: 90ms;
}

.reel-track-three {
  animation-duration: 1.75s;
  animation-delay: 180ms;
}

.reel-item {
  display: grid;
  width: 7rem;
  height: 7rem;
  flex: 0 0 7rem;
  place-items: center;
}

.reel-item svg {
  width: 6rem;
  height: 6rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

@keyframes reel-settle {
  0% {
    transform: translateY(-21rem);
  }
  72% {
    transform: translateY(0.45rem);
  }
  100% {
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reel-track {
    animation: none;
  }
}
</style>
