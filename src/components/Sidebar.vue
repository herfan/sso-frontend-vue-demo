<script setup>
import { FolderOpen, Settings, LogOut } from 'lucide-vue-next';
import { useAuth } from '../composables/useAuth';

const { logout } = useAuth();
</script>

<template>
  <div class="sidebar">
    <div class="logo-container">
      <span class="logo-text">MineDispatch</span>
    </div>

    <nav style="flex-grow: 1">
      <div class="nav-item active">
        <FolderOpen :size="20" />
        <span>Shift Load Dump</span>
      </div>
      <div class="nav-item">
        <Settings :size="20" />
        <span>Settings</span>
      </div>
    </nav>

    <div class="nav-item" style="margin-top: auto" @click="logout">
      <LogOut :size="20" />
      <span>Logout</span>
    </div>
  </div>
</template>
