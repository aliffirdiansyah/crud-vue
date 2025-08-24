<template>
  <div>
    <router-link to="/create" class="bg-blue-500 text-white px-3 py-1 rounded">+ Tambah Post</router-link>
    <table border="1" cellpadding="8" class="mt-4 w-full">
      <thead>
        <tr>
          <th>ID</th><th>Title</th><th>Content</th><th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.id }}</td>
          <td>{{ post.title }}</td>
          <td>{{ post.content }}</td>
          <td>
            <router-link :to="`/edit/${post.id}`" class="text-blue-500">Edit</router-link>
            |
            <button @click="hapus(post.id)" class="text-red-500">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const posts = ref([]);

const getPosts = async () => {
  const res = await axios.get('/api/posts');
  posts.value = res.data;
};

const hapus = async (id) => {
  if (confirm("Yakin hapus?")) {
    await axios.delete(`/api/posts/${id}`);
    getPosts();
  }
};

onMounted(getPosts);
</script>
