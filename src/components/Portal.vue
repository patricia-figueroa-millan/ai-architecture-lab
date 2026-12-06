<script setup>
import {Boxes, Cpu, ArrowRight, ArrowLeft, HardHat, Lock, Brain, ScanSearch, Workflow} from 'lucide-vue-next'
defineProps({section:{type:String,default:'home'}})
const areas=[
 {title:'Optimización del Diseño Arquitectónico con IA',desc:'Exploración, análisis, optimización y visualización de propuestas arquitectónicas mediante herramientas de inteligencia artificial.',icon:Boxes,to:'/arq/optimizacion'},
 {title:'IA aplicada a la práctica profesional del DRO',desc:'Revisión documental, consulta normativa, supervisión y seguimiento de obras.',icon:HardHat}
]
const blocks=[
 {title:'Fundamentos de IA aplicada al diseño arquitectónico',desc:'Conceptos, ingeniería de prompts y uso responsable de la IA.',icon:Brain},
 {title:'Análisis de proyectos arquitectónicos con IA',desc:'Análisis contextual, normativo, funcional, formal y constructivo.',icon:ScanSearch},
 {title:'Diseño generativo y optimización arquitectónica',desc:'Generación y evaluación de alternativas espaciales y formales.',icon:Workflow},
 {title:'Modelado volumétrico, renderizado y visualización con IA',desc:'Experimentación volumétrica y comunicación digital del proyecto arquitectónico.',icon:Boxes,to:'/mass'}
]
</script>
<template>
<div class="portal" :class="['arq','optimization'].includes(section)?'arq-portal':section==='comp'?'comp-portal':''">
  <section v-if="section==='home'" class="portal-hero"><div class="eyebrow">INVESTIGACIÓN · DOCENCIA · VINCULACIÓN</div><h1>DEPI<span>·</span>IA Lab</h1><h2>Plataforma de Inteligencia Artificial Aplicada</h2><p>Investigación, innovación y desarrollo tecnológico</p></section>
  <section v-else-if="section==='arq'" class="portal-hero"><Boxes :size="40"/><h1>ARQ·IA Lab</h1><h2>Inteligencia Artificial Aplicada a la Arquitectura</h2><p>Diseño, análisis y comunicación del entorno construido.</p></section>
  <section v-else-if="section==='comp'" class="portal-hero"><Cpu :size="40"/><h1>COMP·IA Lab</h1><h2>Inteligencia Artificial y Tecnologías Computacionales</h2><p>Computación, investigación y tecnologías emergentes.</p></section>
  <div v-if="section==='home'" class="portal-content"><h2>Espacios de aplicación</h2><div class="portal-grid"><RouterLink to="/arq" class="portal-card arq-card"><Boxes :size="36"/><h3>ARQ·IA Lab</h3><strong>Inteligencia Artificial Aplicada a la Arquitectura</strong><p>Diseño, análisis, modelado y visualización arquitectónica.</p><span>Explorar laboratorio <ArrowRight :size="17"/></span></RouterLink><RouterLink to="/comp" class="portal-card comp-card"><Cpu :size="36"/><h3>COMP·IA Lab</h3><strong>Inteligencia Artificial y Tecnologías Computacionales</strong><p>Computación, investigación y tecnologías emergentes.</p><span>Conocer el espacio <ArrowRight :size="17"/></span></RouterLink></div></div>
  <div v-else-if="section==='arq'||section==='optimization'" class="portal-content application-content">
    <nav v-if="section==='optimization'" class="portal-crumb" aria-label="Ruta de navegación"><RouterLink to="/"><ArrowLeft :size="15"/> DEPI·IA Lab</RouterLink><span>/</span><RouterLink to="/arq">ARQ·IA Lab</RouterLink><span>/</span><span aria-current="page">Optimización del diseño</span></nav>
    <h1 v-if="section==='optimization'">Optimización del Diseño Arquitectónico con IA</h1>
    <h2 v-else>Áreas de aplicación</h2>
    <p v-if="section==='optimization'" class="application-intro">Entornos interactivos para explorar, analizar y optimizar proyectos arquitectónicos.</p>
    <div class="application-grid">
      <component v-for="item in (section==='arq'?areas:blocks)" :key="item.title" :is="item.to?'RouterLink':'article'" v-bind="item.to?{to:item.to}:{'aria-disabled':'true'}" class="application-card" :class="{'application-disabled':!item.to}">
        <div class="application-icon"><component :is="item.icon" :size="26"/></div>
        <div class="application-copy"><h3>{{item.title}}</h3><p>{{item.desc}}</p><div class="application-status"><span :class="['status-label',item.to?'status-active':'status-soon']">{{item.to?'Activo':'Próximamente'}}</span><span v-if="item.to" class="application-action">Explorar <ArrowRight :size="17"/></span><Lock v-else :size="16" aria-hidden="true"/></div></div>
      </component>
    </div>
  </div>
  <div v-else-if="section==='comp'" class="portal-content"><h2>Espacio de integración futura</h2><p>Entornos de experimentación, herramientas de investigación, recursos académicos y desarrollos tecnológicos en computación.</p><RouterLink to="/">Volver al portal principal</RouterLink></div>
  <div v-else class="portal-content"><h1>Acerca de la plataforma</h1><p>DEPI·IA Lab es una plataforma digital concebida para fortalecer la investigación aplicada, la innovación educativa, el desarrollo tecnológico y la vinculación profesional mediante herramientas de inteligencia artificial.</p><p>Promueve la colaboración interdisciplinaria, la experimentación, el pensamiento crítico y el uso responsable de las tecnologías emergentes.</p></div>
</div>
</template>
