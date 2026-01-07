import Vue from 'vue'
import VueRouter from 'vue-router'
import lanhu_xinxiangdaping0526fuben from '../views/lanhu_xinxiangdaping0526fuben/index.vue'
import lanhu_xinxiangdaping05261fuben from '../views/lanhu_xinxiangdaping05261fuben/index.vue'

Vue.use(VueRouter)

const routes = [
    {
    path: '/',
    redirect: "/lanhu_xinxiangdaping0526fuben"
  },
  {
    path: '/lanhu_xinxiangdaping0526fuben',
    name: 'lanhu_xinxiangdaping0526fuben',
    component: lanhu_xinxiangdaping0526fuben
  },
  {
    path: '/lanhu_xinxiangdaping05261fuben',
    name: 'lanhu_xinxiangdaping05261fuben',
    component: lanhu_xinxiangdaping05261fuben
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
