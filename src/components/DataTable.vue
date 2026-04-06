<script setup>
import { MoreVertical } from 'lucide-vue-next';

defineProps({
  data: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
});

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};
</script>

<template>
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Truck</th>
          <th>Shovel</th>
          <th>Material Tonnage</th>
          <th>Material Volume</th>
          <th style="text-align: right">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="6" style="text-align: center; padding: 3rem">
            Loading records...
          </td>
        </tr>
        <tr v-else-if="data.length === 0">
          <td colspan="6" style="text-align: center; padding: 3rem">
            No records found.
          </td>
        </tr>
        <tr v-for="(row, index) in data" :key="index" v-else>
          <td class="cell-bold">{{ formatDate(row.dtTimeFull) }}</td>
          <td>{{ row.strTruckID || row.Truck || '-' }}</td>
          <td>{{ row.strShovelID || row.Shovel || '-' }}</td>
          <td>{{ row.fltTonnage || row.MaterialTonnage || '0' }}</td>
          <td>{{ row.fltVolume || row.MaterialVolume || '0' }}</td>
          <td style="text-align: right">
            <MoreVertical :size="18" color="#64748b" style="cursor: pointer" />
          </td>
        </tr>
      </tbody>
    </table>

    <div class="pagination">
      <div class="pagination-info">
        Showing {{ data.length }} records
      </div>
      <div class="pagination-controls">
        <button class="page-btn">Previous</button>
        <button class="page-btn active">1</button>
        <button class="page-btn">2</button>
        <button class="page-btn">3</button>
        <button class="page-btn">Next</button>
      </div>
    </div>
  </div>
</template>
