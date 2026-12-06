import {createApp} from 'vue'
import {createPinia} from 'pinia'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import Mass from './modules/mass/Mass.vue'
import Future from './components/Future.vue'
import './styles/main.css'
const router=createRouter({history:createWebHashHistory(),routes:[{path:'/',redirect:'/mass'},{path:'/mass',component:Mass},{path:'/render',component:Future,props:{title:'4.2 Renderizado'}},{path:'/walkthrough',component:Future,props:{title:'4.3 Recorrido virtual'}}]})
createApp(App).use(createPinia()).use(router).mount('#app')
