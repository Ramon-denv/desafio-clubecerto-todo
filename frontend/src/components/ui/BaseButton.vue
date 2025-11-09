<template>
	<button
		:type="type"
		:disabled="disabled"
		@click="$emit('click', $event)"
		v-bind="$attrs"
		:class="buttonClass"
	>
		<slot />
	</button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	type: { type: String, default: 'button' },
	variant: { type: String, default: 'primary' },
	disabled: { type: Boolean, default: false },
})

const buttonClass = computed(() => {
	const base = 'px-4 py-2 rounded focus:outline-none transition-shadow'
	if (props.variant === 'primary') return `${base} bg-[#1cff88] text-black font-extrabold rounded-full shadow-md hover:shadow-lg`
	if (props.variant === 'danger') return `${base} bg-red-500 text-white hover:bg-red-600`
	return `${base} bg-gray-200 text-black`
})
</script>