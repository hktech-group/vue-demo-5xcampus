<script setup lang="ts"> 
import { ref } from 'vue';
import {type TodoData } from '@/scripts/types/TodoData';
import { TaskStore } from '@/scripts/stores/TaskStore'; 

const props = defineProps({
  todo: Object as () => TodoData,
})

const taskStore = TaskStore()
const isModifyMode = ref(false)
const editButton = ref('Edit') 
const contentRef = ref(props.todo.content)

async function Delete(id: number) { 
  await  taskStore.deleteItem(id); 
}

async function ModifyModeChange() {
  if(isModifyMode.value) {
    await taskStore.editItem(props.todo.id, contentRef.value);
    isModifyMode.value = false;
    editButton.value = 'Edit';
  } else {
    isModifyMode.value = true;
    editButton.value = 'Save';
  }
}

</script>

<template>
  <li>
    <div class="item-content">
      <label>
        <input type="checkbox" />
        <p v-if="!isModifyMode" class="content">{{ todo.content }}</p>
        <input v-else type="text" class="edit-input" v-model="contentRef" />
      </label>
    </div>
    <div class="item-control">
      <a href="#" @click.prevent="ModifyModeChange()" class="edit">{{ editButton }}</a>
      <a href="#" @click.prevent="Delete(todo.id)" class="delete">Delete</a>
    </div>
  </li>
</template>
