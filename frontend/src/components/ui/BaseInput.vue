<template>
	<input
		ref="input"
		:type="type"
		:placeholder="placeholder"
		:disabled="disabled"
		:value="modelValue"
		@input="onInput"
		v-bind="attrs"
		class="p-2 border rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
	/>
</template>

<script setup>
import { ref, toRefs, useAttrs, onMounted } from 'vue'

const props = defineProps({
	modelValue: { type: [String, Number], default: '' },
	type: { type: String, default: 'text' },
	placeholder: { type: String, default: '' },
	disabled: { type: Boolean, default: false },
	autofocus: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue', 'input'])

const { autofocus } = toRefs(props)
const attrs = useAttrs()
const input = ref(null)

const onInput = (e) => {
	emit('update:modelValue', e.target.value)
	emit('input', e)
}

onMounted(() => {
	if (autofocus.value && input.value && typeof input.value.focus === 'function') {
		input.value.focus()
	}
})
</script>