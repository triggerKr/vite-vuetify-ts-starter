<script setup lang="ts">
import { useGlobalStore, useConfigStore } from '@/store';
import {
  computed,
  nextTick,
  onMounted,
  ref,
  watch,
  type ComputedRef,
  type Ref,
  type WritableComputedRef
} from 'vue';

import { useTheme } from 'vuetify';

// Components
import logo from '@/assets/logo.svg';
import AppBarMenuComponent from '@/components/AppBarMenuComponent.vue';
import DrawerComponent from '@/components/DrawerComponent.vue';

/** Vuetify Theme */
const theme = useTheme();

/** 앱 전역 상태 (로딩, 메시지, 프로그레스 바) */
const globalStore = useGlobalStore();

/** 환경 설정 상태 (테마 등) */
const configStore = useConfigStore();

/** Title */
const title = import.meta.env.VITE_APP_TITLE ?? 'Vuetify3 Application';

/** 좌측 내비게이션 드로어 표시 여부 */
const drawer: Ref<boolean> = ref(false);

/** 로딩 오버레이 표시 여부, 글로벌 스토어 연동 */
const loading: WritableComputedRef<boolean> = computed({
  get: () => globalStore.loading,
  set: v => globalStore.setLoading(v)
});

/** AppBar 프로그레스 바 값 */
const progress: ComputedRef<number | null> = computed(() => globalStore.progress);

/** 스낵바 표시 여부 */
const snackbarVisibility: Ref<boolean> = ref(false);

/** 스낵바에 보여줄 메시지 */
const snackbarText: ComputedRef<string> = computed(() => globalStore.message);

/** 다크 모드인지 확인, Vuetify 테마에 바인딩 */
const isDark: ComputedRef<string> = computed(() => (configStore.theme ? 'dark' : 'light'));

// globalStore.message 값이 바뀌면 스낵바 자동 표시
watch(
  () => globalStore.message,
  message => (snackbarVisibility.value = message !== '')
);

/** 메시지가 비어있으면 스낵바 숨김 */
const onSnackbarChanged = async () => {
  globalStore.setMessage();
  await nextTick();
};

onMounted(() => {
  document.title = title;
});
</script>

<template>
  <v-app :theme="isDark">
    <v-navigation-drawer v-model="drawer" temporary>
      <drawer-component />
    </v-navigation-drawer>

    <v-app-bar>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title tag="h1">{{ title }}</v-app-bar-title>
      <v-spacer />
      <app-bar-menu-component />
      <v-progress-linear
        v-show="loading"
        :active="loading"
        :indeterminate="progress === null"
        :model-value="progress !== null ? progress : 0"
        color="blue-accent-3"
      />
    </v-app-bar>

    <!--라우터 페이지 렌더링-->

    <v-main>
      <router-view v-slot="{ Component, route }">
        <!--transition :name="route.meta.transition as string || 'fade'"-->
        <component :is="Component" :key="route.path" />
        <!--/transition-->
      </router-view>
    </v-main>

    <v-overlay v-model="loading" app class="justify-center align-center" persistent>
      <v-progress-circular indeterminate size="64" />
    </v-overlay>

    <v-snackbar v-model="snackbarVisibility" @update:model-value="onSnackbarChanged">
      {{ snackbarText }}gg
      <template #actions>
        <v-btn icon="mdi-close" @click="onSnackbarChanged" />
      </template>
    </v-snackbar>

    <v-footer app elevation="3">
      <span class="mr-5">2025!! &copy;</span>
    </v-footer>
  </v-app>
  <!-- 메타 태그와 아이콘을 head에 추가 -->
  <teleport to="head">
    <meta name="theme-color" :content="theme.computedThemes.value[isDark].colors.primary" />
    <link rel="icon" :href="logo" type="image/svg+xml" />
  </teleport>
</template>

<style lang="scss">
/* stylelint-disable-next-line scss/load-no-partial-leading-underscore */
@use 'vuetify/_settings';
@use 'sass:map';

html {
  // Fix always scrollbar shown.
  overflow-y: auto;
  // Modern scrollbar style
  scrollbar-width: thin;
  scrollbar-color: map.get(settings.$grey, 'lighten-2') map.get(settings.$grey, 'base');
}

::-webkit-scrollbar {
  width: 0.5rem;
  height: 0.5rem;
}

::-webkit-scrollbar-track {
  box-shadow: inset 0 0 0.5rem rgba(0, 0, 0, 0.1);
  background-color: map.get(settings.$grey, 'lighten-2');
}

::-webkit-scrollbar-thumb {
  border-radius: 0.5rem;
  background-color: map.get(settings.$grey, 'base');
  box-shadow: inset 0 0 0.5rem rgba(0, 0, 0, 0.1);
}

// Fixed a bug that the theme color is interrupted when scrolling
.v-application {
  overflow-y: auto;
}

// Fix app-bar's progress-bar
.v-app-bar .v-progress-linear {
  position: absolute;
  bottom: 0;
}
</style>
