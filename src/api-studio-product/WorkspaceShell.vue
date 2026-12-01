<script setup lang="ts">
import { computed } from 'vue';
import { useStorage } from '@vueuse/core';
import { darkTheme } from 'naive-ui';
import { apiStudioDarkOverrides, apiStudioLightOverrides } from '@/themes/api-studio';
import { config } from '@/config';

type ApiTheme = 'dark' | 'light';
const apiTheme = useStorage<ApiTheme>('api-studio:theme', 'light');
const theme = computed(() => (apiTheme.value === 'dark' ? darkTheme : null));
const themeOverrides = computed(() =>
  apiTheme.value === 'dark' ? apiStudioDarkOverrides : apiStudioLightOverrides,
);
const buildSha = config.app.lastCommitSha;
const buildLabel = buildSha ? `Build ${buildSha.slice(0, 7)}` : '';
const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
</script>

<template>
  <n-config-provider :theme="theme" :theme-overrides="themeOverrides">
    <div class="api-studio-shell" :data-api-theme="apiTheme">
      <header class="api-topbar">
        <a href="/" class="api-brand" aria-label="API Studio overview">
          <span class="api-brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="api-brand-name">API Studio</span>
          <span class="api-brand-tag">by DigDevBox</span>
        </a>

        <div class="api-legend" aria-label="HTTP methods">
          <span v-for="method in methods" :key="method" class="api-legend-chip" :data-method="method">
            <span class="api-legend-dot" aria-hidden="true"/>
            <span class="api-legend-label">{{ method }}</span>
          </span>
        </div>

        <nav class="api-topbar-actions" aria-label="Workspace links">
          <a class="api-iconbtn api-back" href="/docs/">Guides</a>
          <details class="api-settings-menu" data-test-id="workspace-settings">
            <summary class="api-iconbtn api-settings-trigger" data-test-id="settings-trigger" aria-label="Workspace settings">
              <svg class="api-settings-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M8.2 2.5h3.6l.45 1.8c.48.17.92.42 1.32.74l1.78-.55 1.8 3.12-1.34 1.25c.08.5.08 1 0 1.5l1.34 1.25-1.8 3.12-1.78-.55c-.4.32-.84.57-1.32.74l-.45 1.8H8.2l-.45-1.8a5.8 5.8 0 0 1-1.32-.74l-1.78.55-1.8-3.12 1.34-1.25a5 5 0 0 1 0-1.5L2.85 7.61l1.8-3.12 1.78.55c.4-.32.84-.57 1.32-.74L8.2 2.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>
                <circle cx="10" cy="10" r="2.35" stroke="currentColor" stroke-width="1.35"/>
              </svg>
              <span class="api-settings-label">Settings</span>
              <span class="api-settings-chevron" aria-hidden="true">⌄</span>
            </summary>
            <div class="api-settings-panel" role="group" aria-label="Workspace settings" data-test-id="settings-panel">
              <div class="api-settings-intro"><strong>Workspace settings</strong><span>Preferences are saved in this browser.</span></div>
              <section class="api-settings-section" aria-labelledby="api-settings-appearance">
                <p class="api-settings-heading" id="api-settings-appearance">Appearance</p>
                <div class="api-theme-options" role="group" aria-label="Color theme">
                  <button
                    class="api-theme-choice"
                    type="button"
                    data-test-id="theme-light"
                    aria-label="Switch to light theme"
                    :aria-pressed="apiTheme === 'light'"
                    @click="apiTheme = 'light'"
                  >
                    <span class="api-theme-swatch api-theme-swatch-light" aria-hidden="true"/>
                    <span>Light</span>
                  </button>
                  <button
                    class="api-theme-choice"
                    type="button"
                    data-test-id="theme-dark"
                    aria-label="Switch to dark theme"
                    :aria-pressed="apiTheme === 'dark'"
                    @click="apiTheme = 'dark'"
                  >
                    <span class="api-theme-swatch api-theme-swatch-dark" aria-hidden="true"/>
                    <span>Dark</span>
                  </button>
                </div>
              </section>
              <a class="api-settings-privacy" href="/docs/privacy/" data-test-id="settings-privacy-link">
                <span class="api-settings-privacy-title">Data &amp; privacy</span>
                <span class="api-settings-privacy-copy">Browser storage, request routing and credential handling</span>
                <span class="api-settings-privacy-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </details>
          <span
            v-if="buildLabel"
            class="api-build-identity"
            data-test-id="build-identity"
            :title="`Build commit ${buildSha}`"
            :aria-label="`Build commit ${buildSha}`"
          >{{ buildLabel }}</span>
        </nav>
      </header>
      <main class="api-shell-body">
        <slot />
      </main>
    </div>
  </n-config-provider>
</template>

<style scoped>
.api-studio-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  min-height: 100dvh;
  overflow: hidden;
}
.api-topbar {
  display: flex;
  align-items: center;
  gap: var(--api-gap);
  height: var(--api-topbar-h);
  flex: 0 0 var(--api-topbar-h);
  padding: 0 var(--api-pad);
  background: var(--api-surface);
  border-bottom: 1px solid var(--api-border);
}
.api-brand {
  display: inline-flex;
  align-items: center;
  gap: var(--api-gap-sm);
  flex: 0 0 auto;
  color: var(--api-text);
  text-decoration: none;
}
.api-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--api-radius-sm);
  background: var(--api-primary-soft);
  color: var(--api-primary);
}
.api-brand-name {
  font-size: var(--api-fs-lg);
  font-weight: 650;
  letter-spacing: .2px;
}
.api-brand-tag {
  margin-left: var(--api-gap-xs);
  padding-left: var(--api-gap-sm);
  border-left: 1px solid var(--api-border);
  color: var(--api-text-faint);
  font-size: var(--api-fs-xs);
}
.api-legend {
  display: flex;
  align-items: center;
  gap: var(--api-gap);
  margin-left: var(--api-gap-lg);
}
.api-legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--api-text-muted);
  font-size: var(--api-fs-xs);
}
.api-legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--api-method-neutral);
}
.api-legend-chip[data-method="GET"] .api-legend-dot { background: var(--api-method-get); }
.api-legend-chip[data-method="POST"] .api-legend-dot { background: var(--api-method-post); }
.api-legend-chip[data-method="PUT"] .api-legend-dot { background: var(--api-method-put); }
.api-legend-chip[data-method="PATCH"] .api-legend-dot { background: var(--api-method-patch); }
.api-legend-chip[data-method="DELETE"] .api-legend-dot { background: var(--api-method-delete); }
.api-legend-label { font-family: var(--api-font-mono); font-weight: 650; }
.api-topbar-actions {
  display: flex;
  align-items: center;
  gap: var(--api-gap-sm);
  margin-left: auto;
}
.api-settings-menu {
  position: relative;
}
.api-settings-menu > .api-settings-trigger {
  min-height: 44px;
  gap: 8px;
  list-style: none;
  transition: border-color .15s ease, background .15s ease, color .15s ease;
}
.api-settings-menu > .api-settings-trigger:hover {
  border-color: var(--api-primary-line);
}
.api-settings-menu[open] > .api-settings-trigger {
  border-color: var(--api-primary-line);
  background: var(--api-primary-soft);
  color: var(--api-primary);
}
.api-settings-trigger::-webkit-details-marker {
  display: none;
}
.api-settings-icon {
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
}
.api-settings-chevron {
  color: var(--api-text-muted);
  font-size: 11px;
  transition: transform .15s ease;
}
.api-settings-menu[open] .api-settings-chevron {
  transform: rotate(180deg);
}
.api-settings-intro {
  display: grid;
  gap: 4px;
  padding: 2px 2px 11px;
  border-bottom: 1px solid var(--api-border);
}
.api-settings-intro strong {
  color: var(--api-text);
  font-size: var(--api-fs-sm);
  font-weight: 700;
}
.api-settings-intro span {
  color: var(--api-text-muted);
  font-size: var(--api-fs-xs);
  line-height: 1.4;
}
.api-settings-trigger:focus-visible,
.api-theme-choice:focus-visible,
.api-settings-privacy:focus-visible {
  outline: 2px solid var(--api-primary);
  outline-offset: 2px;
}
.api-settings-panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  display: grid;
  gap: 14px;
  width: min(320px, calc(100vw - 40px));
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid var(--api-border);
  border-radius: 12px;
  background: var(--api-surface);
  color: var(--api-text);
  box-shadow: 0 18px 48px rgba(14, 22, 38, .2);
}
.api-settings-section {
  display: grid;
  gap: 9px;
}
.api-settings-heading {
  margin: 0;
  color: var(--api-text-muted);
  font-size: var(--api-fs-xs);
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
}
.api-theme-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.api-theme-choice {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 0;
  min-height: 44px;
  padding: 0 10px;
  border: 1px solid var(--api-border);
  border-radius: var(--api-radius-sm);
  background: var(--api-surface-2);
  color: var(--api-text-soft);
  font: inherit;
  font-size: var(--api-fs-sm);
  cursor: pointer;
  transition: border-color .15s ease, background .15s ease, color .15s ease;
}
.api-theme-choice:hover,
.api-settings-privacy:hover {
  border-color: var(--api-primary-line);
  color: var(--api-text);
}
.api-theme-choice[aria-pressed="true"] {
  border-color: var(--api-primary);
  background: var(--api-primary-soft);
  color: var(--api-primary);
  box-shadow: inset 0 0 0 1px var(--api-primary-line);
}
.api-theme-swatch {
  width: 13px;
  height: 13px;
  border: 1px solid var(--api-border);
  border-radius: 4px;
}
.api-theme-swatch-light {
  background: linear-gradient(135deg, #ffffff 50%, #e9e6f3 50%);
}
.api-theme-swatch-dark {
  background: linear-gradient(135deg, #172236 50%, #080d18 50%);
}
.api-settings-privacy {
  position: relative;
  display: grid;
  gap: 4px;
  min-width: 0;
  padding: 11px 32px 11px 12px;
  border: 1px solid var(--api-border);
  border-radius: var(--api-radius-sm);
  color: var(--api-text);
  text-decoration: none;
  transition: border-color .15s ease, background .15s ease;
}
.api-settings-privacy:hover {
  background: var(--api-primary-soft);
}
.api-settings-privacy-title {
  font-size: var(--api-fs-sm);
  font-weight: 650;
}
.api-settings-privacy-copy {
  color: var(--api-text-muted);
  font-size: var(--api-fs-xs);
  line-height: 1.45;
}
.api-settings-privacy-arrow {
  position: absolute;
  top: 50%;
  right: 12px;
  color: var(--api-primary);
  transform: translateY(-50%);
}
.api-iconbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid var(--api-border);
  border-radius: var(--api-radius-sm);
  background: var(--api-surface-2);
  color: var(--api-text-soft);
  font: inherit;
  font-size: var(--api-fs-sm);
  text-decoration: none;
  cursor: pointer;
}
.api-iconbtn:hover { border-color: var(--api-primary-line); color: var(--api-text); }
.api-build-identity {
  color: var(--api-text-faint);
  font-family: var(--api-font-mono);
  font-size: var(--api-fs-xs);
}
.api-shell-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  background: var(--api-bg);
}
@media (max-width: 760px) {
  .api-legend { display: none; }
}
@media (max-width: 520px) {
  .api-topbar { gap: 7px; padding: 0 9px; }
  .api-brand { gap: 6px; }
  .api-brand-mark { width: 26px; height: 26px; }
  .api-brand-name { font-size: var(--api-fs); }
  .api-brand-tag, .api-build-identity { display: none; }
  .api-topbar-actions { gap: 5px; }
  .api-iconbtn { padding: 0 8px; }
  .api-settings-trigger { min-height: 44px; min-width: 44px; width: 44px; padding: 0; gap: 0; justify-content: center; }
  .api-settings-label, .api-settings-chevron { display: none; }
  .api-settings-panel {
    position: fixed;
    top: calc(var(--api-topbar-h) + 8px);
    right: 10px;
    width: min(320px, calc(100vw - 40px));
  }
}
</style>
