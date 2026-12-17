<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = withDefaults(
  defineProps<{
    id: string;
    label: string;
    type?: string;
    placeholder?: string;
    icon?: string;
    required?: boolean;
    autocomplete?: string;
  }>(),
  {
    type: "text",
    placeholder: "",
    icon: undefined,
    required: false,
    autocomplete: undefined,
  },
);

const model = defineModel<string>({ default: "" });
</script>

<template>
  <label :for="props.id" class="flex flex-col gap-gutter-xs">
    <span class="font-label text-label-md text-on-surface">{{ props.label }}</span>

    <div class="relative flex items-center">
      <MaterialIcon
        v-if="props.icon"
        :name="props.icon"
        size="18px"
        class="absolute left-3 text-on-surface-variant pointer-events-none"
      />

      <input
        :id="props.id"
        v-model="model"
        :type="props.type"
        :placeholder="props.placeholder"
        :required="props.required"
        :autocomplete="props.autocomplete"
        :class="[
          'w-full py-gutter-sm rounded-md bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-tint focus:outline-none',
          props.icon ? 'pl-10' : 'pl-gutter-lg',
          $slots.trailing ? 'pr-11' : 'pr-gutter-lg',
        ]"
      />

      <div v-if="$slots.trailing" class="absolute right-2">
        <slot name="trailing" />
      </div>
    </div>
  </label>
</template>
