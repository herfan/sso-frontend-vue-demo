<script setup>
import { computed } from 'vue';
import { Search, Bell, Settings } from 'lucide-vue-next';
import { useAuth } from '../composables/useAuth';

const { user } = useAuth();

const initials = computed(() => {
  return user.value?.profile?.preferred_username?.substring(0, 2).toUpperCase() || 'U';
});
</script>

<template>
  <header class="header">
    <div class="search-bar">
      <Search :size="18" color="#64748b" />
      <input type="text" placeholder="Search shift records..." />
    </div>

    <div class="header-actions">
      <Bell :size="20" color="#64748b" style="cursor: pointer" />
      <Settings :size="20" color="#64748b" style="cursor: pointer" />

      <div class="user-profile">
        <div class="user-info">
          <div class="user-name">{{ user?.profile?.preferred_username || 'User' }}</div>
          <div class="user-role">{{ user?.profile?.email || 'Authenticated' }}</div>
        </div>
        <div class="avatar">{{ initials }}</div>
      </div>
    </div>
  </header>
</template>
