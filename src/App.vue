<script setup>
import {ref} from 'vue'
import {Boxes,Layers,Footprints,PanelLeftClose,PanelLeftOpen} from 'lucide-vue-next'
import {useProject} from './core/project'
const store=useProject(),collapsed=ref(false)
const links=[{to:'/mass',name:'4.1 Masa arquitectónica',icon:Boxes},{to:'/render',name:'4.2 Renderizado',icon:Layers},{to:'/walkthrough',name:'4.3 Recorrido virtual',icon:Footprints}]
</script>
<template><div class="shell" :class="{collapsed}"><aside class="sidebar"><div class="brand"><Boxes :size="30"/><strong v-if="!collapsed">AI Architecture<br>Lab</strong><button class="side-toggle" @click="collapsed=!collapsed" aria-label="Alternar menú"><component :is="collapsed?PanelLeftOpen:PanelLeftClose" :size="19"/></button></div><small v-if="!collapsed">LABORATORIO · TEMA 4</small><nav><RouterLink v-for="l in links" :key="l.to" :to="l.to" :title="l.name"><component :is="l.icon" :size="20"/><span v-if="!collapsed">{{l.name}}</span></RouterLink></nav><footer v-if="!collapsed">Prototipo educativo · 2.3 · pre.2</footer></aside><main><header class="top"><span>AI ARCHITECTURE LAB / TEMA 4</span><strong>{{store.model.project}}</strong></header><RouterView/></main></div></template>
