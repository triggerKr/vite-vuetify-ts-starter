import { useGlobalStore } from '@/store'; //Pinia에서 만든 글로벌 스토어를 가져옵니다.
import {
  createRouter, //Vue Router에서 라우터 생성과 히스토리 모드를 정의합니다.
  createWebHistory,
  type Router, //Vue Router의 타입 정의
  type NavigationGuardNext,
  type RouteLocationNormalized,
  type RouteRecordRaw
} from 'vue-router';

// Components
import HomeView from '@/views/HomeView.vue'; //라우터에서 사용할 페이지 컴포넌트를 가져옵니다.

/** Router Rules */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: async () => await import('@/views/AboutView.vue')
  }
];

/** Vue Router */
const router: Router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // createWebHashHistory(import.meta.env.BASE_URL)
  routes
});

//라우터 이동 전 실행되는 코드입니다.
router.beforeEach(
  async (
    _to: RouteLocationNormalized, //이동할 라우트 정보
    _from: RouteLocationNormalized, //현재 라우트 정보
    next: NavigationGuardNext //라우트 이동 허용
  ) => {
    const globalStore = useGlobalStore();

    globalStore.setMessage('');
    next();
  }
);

//라우트 이동 후 항상 실행
//로딩 상태 해제, 트래킹 등 처리 가능
router.afterEach(() => {
  const globalStore = useGlobalStore();
  // Hide Loading
  globalStore.setLoading(false);
});

/* 스크롤 동작: 페이지 이동 시 스크롤 위치를 제어
const scrollBehavior = async (
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  savedPosition: RouteLocation
): Promise<any> => {
  let scrollpos = {};
  if (to.hash) {//URL에 #id가 있으면 해당 엘리먼트로 스크롤
    scrollpos = {
      el: to.hash,
      behavior: 'smooth',
    };
  } else if (savedPosition) {
    scrollpos = savedPosition;
  } else {
    scrollpos = { top: 0 };
  }
  return await new Promise((resolve, _reject) => {
    setTimeout(() => {
      resolve(scrollpos);
    }, 600);
  });
};
*/

export default router;
