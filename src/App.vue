<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{ initialItems?: string[] }>();
const items = ref<string[]>(props.initialItems ? [...props.initialItems] : []);
const draft = ref("");

function addItem(): void {
  const name = draft.value.trim();
  if (!name) return;
  items.value.push(name);
  draft.value = "";
}

function removeItem(index: number): void {
  items.value.splice(index, 1);
}
</script>

<template>
  <main class="sandbox">
    <h1>Hulane 沙箱待办</h1>
    <form class="add-form" @submit.prevent="addItem">
      <input v-model="draft" aria-label="新待办" placeholder="输入待办" />
      <button type="submit">添加</button>
    </form>
    <ul class="items">
      <li v-for="(item, index) in items" :key="`${item}-${index}`">
        <span>{{ item }}</span>
        <button aria-label="移除" @click="removeItem(index)">移除</button>
      </li>
    </ul>
    <p>共 {{ items.length }} 项</p>
  </main>
</template>
