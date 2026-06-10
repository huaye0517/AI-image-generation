import { createRouter, createWebHistory } from 'vue-router'
import ReplicateView from '@/views/ReplicateView.vue'

// 功能页面路由：主图复刻、图生图、文生图、摄影场景图、历史项目、管理控制台
const routes = [
  {
    path: '/',
    redirect: '/image-to-image',
  },
  {
    path: '/replicate',
    name: 'replicate',
    component: ReplicateView,
    meta: { title: '主图复刻' },
  },
  {
    path: '/image-to-image',
    name: 'image-to-image',
    component: () => import('@/views/ImageToImageView.vue'),
    meta: { title: '图生图' },
  },
  {
    path: '/text-to-image',
    name: 'text-to-image',
    component: () => import('@/views/TextToImageView.vue'),
    meta: { title: '文生图' },
  },
  {
    path: '/scene',
    name: 'scene',
    component: () => import('@/views/SceneView.vue'),
    meta: { title: '摄影场景图' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/ProjectsView.vue'),
    meta: { title: '历史项目' },
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/AdminView.vue'),
    meta: { title: '管理控制台' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
