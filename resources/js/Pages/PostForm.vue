<template>
  <div>
    <h2>{{ isEdit ? 'Edit Post' : 'Tambah Post' }}</h2>
    <form @submit.prevent="save">
      <div>
        <label>Title</label><br>
        <input v-model="form.title" type="text" class="border px-2 py-1">
      </div>
      <div>
        <label>Content</label><br>
        <textarea v-model="form.content" class="border px-2 py-1"></textarea>
      </div>
      <button type="submit" class="bg-green-500 text-white px-3 py-1 rounded mt-2">Simpan</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const route = useRoute();

const form = ref({ title: '', content: '' });
const isEdit = route.params.id !== undefined;

const save = async () => {
  if (isEdit) {
    await axios.put(`/api/posts/${route.params.id}`, form.value);
  } else {
    await axios.post('/api/posts', form.value);
  }
  router.push('/');
};

onMounted(async () => {
  if (isEdit) {
    const res = await axios.get(`/api/posts/${route.params.id}`);
    form.value = res.data;
  }
});
</script>
