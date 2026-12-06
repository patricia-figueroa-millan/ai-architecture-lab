import {defineStore} from 'pinia'
import {projectDefinition} from './project-state.js'
export {preset,clone} from './project-state.js'
export {metrics,area} from './analysis.js'
export const useProject=defineStore('project',projectDefinition)
