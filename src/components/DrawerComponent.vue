<script setup lang="ts">
import type DrawerMenuItem from '@/interfaces/DrawerMenuItemInterface';

/** Drawer menu items to → Vue Router 링크 객체*/
const items: DrawerMenuItem[] = [
  { title: 'Home', icon: 'mdi-home', to: { name: 'Home' } },
  { title: '-' /* Divider */ },
  { title: 'About', icon: 'mdi-information', to: { name: 'About' } },
  {
    title: 'Disabled Item',
    icon: 'mdi-cancel' /* to가 비어있으면 해당 메뉴 비활성화(disabled) 처리*/
  }
];
</script>

<template>
  <v-list nav> <!--네비게이션 용 리스트임을 표시-->
    <template v-for="item in items" :key="item.title">
      <v-divider v-if="item.title === '-'" />
      <template v-else>
        <!-- Menu Item -->
        <v-list-item
          v-if="!item.items"
          :disabled="!item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
          link
        />
        <!-- Sub menu -->
        <v-list-group v-else-if="item.items" v-model="item.active">
          <template #activator="{ props }">
            <v-list-item v-bind="props" :prepend-icon="item.icon" :title="item.title" />
          </template>
          <!-- Sub menu item -->
          <template v-for="subItem in item.items" :key="subItem.title">
            <v-divider v-if="subItem.title === '-'" />
            <v-list-item
              v-else
              :disabled="!subItem.to"
              :prepend-icon="subItem.icon"
              :title="subItem.title"
              :to="subItem.to"
              link
            />
          </template>
        </v-list-group>
      </template>
    </template>
  </v-list>
</template>
