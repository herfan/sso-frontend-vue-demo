<script setup>
import { ref, onMounted, watch } from 'vue';
import { useAuth } from './composables/useAuth';
import Sidebar from './components/Sidebar.vue';
import Header from './components/Header.vue';
import DataTable from './components/DataTable.vue';
import { getShiftLoadDump } from './api/service';

const { isAuthenticated, isLoading: authLoading, error: authError, login, initAuth, user } = useAuth();

const data = ref([]);
const dataLoading = ref(false);
const startDate = ref('');
const endDate = ref('');

const fetchData = async () => {
  if (!isAuthenticated.value) return;

  dataLoading.value = true;
  try {
    const token = user.value?.access_token;
    const result = await getShiftLoadDump(startDate.value, endDate.value, token);
    data.value = result;
  } catch (err) {
    console.error('Fetch error:', err);
  } finally {
    dataLoading.value = false;
  }
};

onMounted(async () => {
  await initAuth();
  if (isAuthenticated.value) {
    fetchData();
  }
});

watch(isAuthenticated, (newVal) => {
  if (newVal) {
    fetchData();
  }
});

const handleSearch = () => {
  fetchData();
};
</script>

<template>
  <div v-if="authLoading" style="display: flex; height: 100vh; align-items: center; justify-content: center;">
    Loading authentication...
  </div>

  <div v-else-if="authError" style="display: flex; height: 100vh; align-items: center; justify-content: center; flex-direction: column;">
    <p>Authentication Error: {{ authError.message }}</p>
    <button @click="login" class="btn-search">Retry Login</button>
  </div>

  <div v-else-if="!isAuthenticated" style="display: flex; height: 100vh; width: 100vw; align-items: center; justify-content: center; background-color: #f8fafc; position: fixed; top: 0; left: 0; z-index: 9999;">
    <div style="text-align: center; background-color: white; padding: 3rem; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1); max-width: 400px; width: 90%;">
      <h1 class="logo-text" style="font-size: 2.5rem; margin-bottom: 0.5rem; color: #0f172a;">MineDispatch</h1>
      <p style="color: #64748b; margin-bottom: 2rem;">Shift Load Dump</p>
      <button @click="login" class="btn-search" style="width: 100%; padding: 0.75rem; font-size: 1rem;">
        Login with Keycloak
      </button>
    </div>
  </div>

  <div v-else class="app-container">
    <Sidebar />

    <main class="main-content">
      <Header />

      <div class="content-body">
        <div class="page-header">
          <h1 class="page-title">Shift Load Dump</h1>
          <div class="breadcrumb">
            Home / Shift Load Dump
          </div>
        </div>

        <form class="filter-section" id="filter-form" @submit.prevent="handleSearch">
          <div class="filter-group">
            <label for="startDate">Start Date</label>
            <input type="date" id="startDate" v-model="startDate" />
          </div>
          <div class="filter-group">
            <label for="endDate">End Date</label>
            <input type="date" id="endDate" v-model="endDate" />
          </div>
          <button type="submit" class="btn-search">
            Apply Filters
          </button>
        </form>

        <DataTable :data="data" :loading="dataLoading" />
      </div>
    </main>
  </div>
</template>
