<script setup lang="ts">
import { ref } from 'vue';
import { TaskStore } from '@/scripts/stores/TaskStore';  
 
const task = ref('') 
const taskStore = TaskStore()
 
const addTask = async () => {
  
  if (task.value != '') { 
   await taskStore.addTask(task.value);
  }
}
</script>

<template>
  <section id="taskSection">
    <form id="todoForm"> 
      <input v-model="task" type="text" id="taskInput" autocomplete="off" spellcheck="false" placeholder="做點重要的事吧..." />
      <button @click="addTask" id="addTodoBtn">新增</button>
    </form>
  </section>
</template>
