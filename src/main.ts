/**
 * Vue3 Main script
 */

// Load vue core
import store from '@/store';
import { createApp } from 'vue';

import App from '@/App.vue';
import vuetify from '@/plugins/vuetify';
import router from '@/router';

/** Register Vue */
const vue = createApp(App);
vue.use(router);
vue.use(store);
vue.use(vuetify);

// Run!
router
  .isReady() //Vue Router가 초기화될 때까지 기다림
  .then(() => vue.mount('#app'))//라우터 준비가 끝나면 Vue 앱을 #app 요소에 연결
  .catch(e => console.error(e));
