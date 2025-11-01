<template>
  <div id="app-container">
    <h1>{{ message }}</h1>
    <p>This is a Vue 3 app running on Cloudflare Workers!</p>
    <div class="actions">
      <button @click="fetchMessage" type="button">
        Fetch Message
      </button>
      <button @click="fetchRandomUUID" type="button">
        Get Random UUID
      </button>
    </div>
    <div v-if="randomUUID" class="result">
      <p><strong>Random UUID:</strong> {{ randomUUID }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const message = ref<string>('Loading...');
const randomUUID = ref<string>('');

const fetchMessage = async () => {
  try {
    const response = await fetch('/message');
    const text = await response.text();
    message.value = text;
  } catch (error) {
    console.error('Error fetching message:', error);
    message.value = 'Error loading message';
  }
};

const fetchRandomUUID = async () => {
  try {
    const response = await fetch('/random');
    const text = await response.text();
    randomUUID.value = text;
  } catch (error) {
    console.error('Error fetching UUID:', error);
    randomUUID.value = 'Error loading UUID';
  }
};

onMounted(() => {
  fetchMessage();
});
</script>

<style scoped>
#app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

h1 {
  color: #f38020;
  margin-bottom: 1rem;
}

.actions {
  display: flex;
  gap: 1rem;
  margin: 2rem 0;
}

button {
  padding: 0.75rem 1.5rem;
  background-color: #f38020;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #d66f1a;
}

.result {
  margin-top: 2rem;
  padding: 1rem;
  background-color: #f5f5f5;
  border-radius: 4px;
  word-break: break-all;
}
</style>
