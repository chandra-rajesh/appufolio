<script>
	import '../app.css';
	import PaperPlane from '../lib/PaperPlane.svelte';
	let { children } = $props();
</script>

<PaperPlane />

<main class="mx-auto max-w-180 px-6 pt-14 pb-24">
	{@render children()}
</main>