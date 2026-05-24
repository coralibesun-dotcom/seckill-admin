import { MockMethod } from 'vite-plugin-mock'
import { SUCCESS_CODE } from '@/constants'

const timeout = 1000

const adminList = [
  {
    path: '/admin/goods',
    component: '#',
    name: 'adminGoods',
    meta: {
      title: 'router.goods',
      icon: 'ep:shopping-cart'
    }
  },
  {
    path: '/admin/activity',
    component: '#',
    name: 'adminActivity',
    meta: {
      title: 'router.activity',
      icon: 'ep:flag'
    }
  },
  {
    path: '/admin/order',
    component: '#',
    name: 'adminOrder',
    meta: {
      title: 'router.order',
      icon: 'ep:tickets'
    }
  },
  {
    path: '/admin/user',
    component: '#',
    name: 'adminUser',
    meta: {
      title: 'router.user',
      icon: 'ep:user'
    }
  },
  {
    path: '/admin/log',
    component: '#',
    name: 'adminLog',
    meta: {
      title: 'router.log',
      icon: 'ep:document-copy'
    }
  }
]

const testList: string[] = [
  '/admin/goods',
  '/admin/activity',
  '/admin/order',
  '/admin/user',
  '/admin/log'
]

export default [
  // 列表接口
  {
    url: '/mock/role/list',
    method: 'get',
    timeout,
    response: ({ query }) => {
      const { roleName } = query
      return {
        code: SUCCESS_CODE,
        data: roleName === 'admin' ? adminList : testList
      }
    }
  }
] as MockMethod[]
