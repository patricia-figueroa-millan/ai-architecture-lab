<script setup>
import {ref,computed} from 'vue'
import {useRoute} from 'vue-router'
import {Boxes,Layers,Footprints,PanelLeftClose,PanelLeftOpen,ArrowLeft} from 'lucide-vue-next'
import {useProject} from './core/project'
import InstitutionalHeader from './components/InstitutionalHeader.vue'
import InstitutionalFooter from './components/InstitutionalFooter.vue'
const store=useProject(),collapsed=ref(false),route=useRoute()
const links=[{to:'/mass',name:'Masa arquitectónica',icon:Boxes},{to:'/render',name:'Renderizado',icon:Layers},{to:'/walkthrough',name:'Recorrido virtual',icon:Footprints}]
const workspace=computed(()=>links.some(l=>l.to===route.path))
</script>
<template><template v-if="workspace"><div class="shell" :class="{collapsed}"><aside class="sidebar"><div class="brand"><Boxes :size="30"/><strong v-if="!collapsed">ARQ·IA Lab</strong><button class="side-toggle" @click="collapsed=!collapsed" aria-label="Alternar menú" :aria-expanded="!collapsed"><component :is="collapsed?PanelLeftOpen:PanelLeftClose" :size="19"/></button></div><small v-if="!collapsed">Modelado volumétrico, renderizado y visualización con IA</small><nav><RouterLink v-for="l in links" :key="l.to" :to="l.to" :title="l.name"><component :is="l.icon" :size="20"/><span v-if="!collapsed">{{l.name}}</span></RouterLink></nav><RouterLink to="/arq/optimizacion" class="back-lab" title="Volver a Optimización del Diseño Arquitectónico"><ArrowLeft :size="18"/><span v-if="!collapsed">Volver a optimización</span></RouterLink></aside><main class="workspace-main"><InstitutionalHeader/><header class="top"><span><RouterLink to="/">DEPI·IA Lab</RouterLink> / <RouterLink to="/arq">ARQ·IA Lab</RouterLink> / <RouterLink to="/arq/optimizacion">Optimización del diseño</RouterLink></span><strong>{{store.model.project}}</strong></header><RouterView/><InstitutionalFooter/></main></div></template><template v-else><InstitutionalHeader/><nav class="portal-nav" aria-label="Navegación principal"><RouterLink to="/" class="portal-wordmark">DEPI·IA Lab</RouterLink><div><RouterLink to="/">Inicio</RouterLink><RouterLink to="/arq">ARQ·IA Lab</RouterLink><RouterLink to="/comp">COMP·IA Lab</RouterLink><RouterLink to="/about">Acerca de</RouterLink></div></nav><main><RouterView/></main><InstitutionalFooter/></template></template>
