import {createApp} from 'vue'
import {createPinia} from 'pinia'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import Mass from './modules/mass/Mass.vue'
import Future from './components/Future.vue'
import Portal from './components/Portal.vue'
import './styles/main.css'
const router=createRouter({history:createWebHashHistory(),routes:[{path:'/',component:Portal,props:{section:'home'}},{path:'/arq',component:Portal,props:{section:'arq'}},{path:'/arq/optimizacion',component:Portal,props:{section:'optimization'}},{path:'/comp',component:Portal,props:{section:'comp'}},{path:'/about',component:Portal,props:{section:'about'}},{path:'/mass',component:Mass},{path:'/render',component:Future,props:{title:'Renderizado'}},{path:'/walkthrough',component:Future,props:{title:'Recorrido virtual'}}],scrollBehavior(to,from){if(to.path!==from.path)return {top:0}}})
createApp(App).use(createPinia()).use(router).mount('#app')
