<script>
	import { projects } from '#lib/data.js';
</script>

<svelte:head>
	<title>Archive — CHANDRA RAJESH</title>
</svelte:head>

<a href="/" class="mb-8 inline-block text-[14px] text-neutral-500 hover:text-neutral-900">← Back</a>
<h2 class="font-serif mb-8 text-xl">Projects and Skills — Archive</h2>

{#each projects as p}
	<article class="mb-10 flex flex-col gap-4 sm:flex-row sm:gap-6">
		<!-- one photo -->
		<div
			class="{p.color} grid aspect-4/3 w-full shrink-0 place-items-center overflow-hidden rounded-2xl text-xs text-black/45 sm:w-56"
		>
			{#if p.image}
				<img src={p.image} alt={p.name} class="size-full object-cover" />
			{:else}
				Project photo
			{/if}
		</div>

		<!-- text -->
		<div class="min-w-0 flex-1">
			<div class="flex items-baseline justify-between gap-4">
				<h3 class="text-[17px] font-medium">{p.name}</h3>
				<span class="text-[13px] text-neutral-500">{p.year}</span>
			</div>
			<p class="mt-1 text-[14px] font-light italic">{p.subtitle}</p>
			<p class="mt-1.5 text-[13.5px] leading-[1.65] font-light text-neutral-600">{p.desc}</p>

			{#if p.links?.length}
				<div class="mt-3 flex flex-wrap gap-x-4 gap-y-1">
					{#each p.links as l}
						<a
							href={l.href}
							target="_blank"
							rel="noopener noreferrer"
							class="text-[13px] text-neutral-500 underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900"
						>
							{l.label} ↗
						</a>
					{/each}
				</div>
			{/if}
		</div>
	</article>
{/each}