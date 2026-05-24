import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import type { App } from 'vue'
import { Layout } from '@/utils/routerHelper'
import { useI18n } from '@/hooks/web/useI18n'

const { t } = useI18n()

export const constantRouterMap: AppRouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: '/level',
    name: 'Root',
    meta: {
      hidden: true
    }
  },
  {
    path: '/redirect',
    component: Layout,
    name: 'Redirect',
    children: [
      {
        path: '/redirect/:path(.*)',
        name: 'Redirect',
        component: () => import('@/views/Redirect/Redirect.vue'),
        meta: {}
      }
    ],
    meta: {
      hidden: true,
      noTagsView: true
    }
  },
  {
    path: '/login',
    component: () => import('@/views/Login/Login.vue'),
    name: 'Login',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/404',
    component: () => import('@/views/Error/404.vue'),
    name: 'NoFind',
    meta: {
      hidden: true,
      title: '404',
      noTagsView: true
    }
  }
]

export const asyncRouterMap: AppRouteRecordRaw[] = [
  {
    path: '/admin/goods',
    component: Layout,
    name: 'adminGoods',
    meta: {
      title: t('router.goods'),
      icon: 'ep:shopping-cart'
    }
  },
  {
    path: '/admin/activity',
    component: Layout,
    name: 'adminActivity',
    meta: {
      title: t('router.activity'),
      icon: 'ep:flag'
    }
  },
  {
    path: '/admin/order',
    component: Layout,
    name: 'adminOrder',
    meta: {
      title: t('router.order'),
      icon: 'ep:tickets'
    }
  },
  {
    path: '/admin/user',
    component: Layout,
    name: 'adminUser',
    meta: {
      title: t('router.user'),
      icon: 'ep:user'
    }
  },
  {
    path: '/admin/log',
    component: Layout,
    name: 'adminLog',
    meta: {
      title: t('router.log'),
      icon: 'ep:document-copy'
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  strict: true,
  routes: constantRouterMap as RouteRecordRaw[],
  scrollBehavior: () => ({ left: 0, top: 0 })
})

export const resetRouter = (): void => {
  const resetWhiteNameList = ['Redirect', 'Login', 'NoFind', 'Root']
  router.getRoutes().forEach((route) => {
    const { name } = route
    if (name && !resetWhiteNameList.includes(name as string)) {
      router.hasRoute(name) && router.removeRoute(name)
    }
  })
}

export const setupRouter = (app: App<Element>) => {
  app.use(router)
}

export default router
