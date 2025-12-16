import { ref } from "vue"
import { defineStore } from "pinia"
import axios, { type AxiosRequestConfig } from 'axios';
import { UserStore } from "./UserStore.js"
import { type TodoData } from "../types/TodoData.js"


const TaskStore = defineStore("task_store", () => {
    // States
    const todos = ref<Array<TodoData>>([])
    const currentItem = ref<TodoData | null>(null)
    const userStore = UserStore()

    const refreshList = async () => {
        userStore.refreshData()
        // 取得授權碼
        const Authorization = userStore.token;
        console.log("Authorization", Authorization);
        if (!Authorization) {
            console.log("No Authorization token found.");
            return;
        }

        const config: AxiosRequestConfig = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': Authorization
            }
        };

        const result = await axios.get('https://todoo.5xcamp.us/todos', config)
        todos.value = result.data.todos as Array<TodoData>
        console.log("todos", todos.value);
    }

    const editItem = async (id: number, content: string) => {
        //userStore.refreshData()
        const Authorization = userStore.token;
        if (!Authorization) {
            console.log("No Authorization token found.");
            return;
        }
        const config: AxiosRequestConfig = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': Authorization
            }
        };
        const body = {
            "todo": {
                "content": content
            }
        }
        const result = await axios.put(`https://todoo.5xcamp.us/todos/${id}`, body, config)
        console.log("edit item result", result.data)
        refreshList()
    }


    const deleteItem = async (id: number) => {
        //userStore.refreshData()
        const Authorization = userStore.token;
        if (!Authorization) {
            console.log("No Authorization token found.");
            return;
        }

        const config: AxiosRequestConfig = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': Authorization
            }
        };
        const result = await axios.delete(`https://todoo.5xcamp.us/todos/${id}`, config)
        console.log("delete item result", result.data)

        refreshList()
    }

    // add Task
    const addTask = async (task: string) => {
        //userStore.refreshData()
        const Authorization = userStore.token;
        if (!Authorization) {
            console.log("No Authorization token found.");
            return;
        }
        const config: AxiosRequestConfig = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': Authorization
            }
        };

        const body = {
            "todo": {
                "content": task
            }
        }
        const result = await axios.post('https://todoo.5xcamp.us/todos', body, config)
        console.log("add task result", result.data)

        refreshList()
    }

    //   // Actions
    //   const setUserData = (token: string, email: string): void => {
    //     localStorage.setItem("__todo_token__", token)
    //     localStorage.setItem("__todo_email__", email)
    //   }

    //   const changeSection = (state: SectionState): void => {
    //     section.value = state
    //   }

    return { todos, currentItem, refreshList, addTask, deleteItem, editItem }
})

export { TaskStore }
