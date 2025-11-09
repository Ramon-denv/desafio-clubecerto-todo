<template>
	<div class="fixed inset-0 z-50 flex items-center justify-center">
		<div class="absolute inset-0 bg-black opacity-40" @click="$emit('close')"></div>
		<div class="bg-white rounded shadow-lg z-10 w-full max-w-lg mx-4 p-4">
			<button class="float-right text-gray-500" @click="$emit('close')">✕</button>
			<div class="clear-both">
				<slot />
			</div>
		</div>
	</div>
</template>

<script setup>
</script>

<style scoped>
</style>