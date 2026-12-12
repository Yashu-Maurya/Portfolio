<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<section class="wrapper" aria-label={title}>
	<h2 class="title">{title}</h2>
	{@render children()}
</section>

<style>
	.wrapper {
		display: flex;
		flex-direction: column;
		max-width: 1234px;
		padding: 16px;
		margin: auto auto;
		font-family: 'inter';
		font-size: 28px;

		margin-bottom: 64px;
	}

	.title {
		font-size: 2em;
		margin-block: 0.67em;
		text-align: end;
	}
</style>
