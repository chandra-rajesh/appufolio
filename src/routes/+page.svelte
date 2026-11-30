<script>
	import { projects, jobs, achievements, scrapbook, links, avatar } from '#lib/data.js';
    
	const tilt = ['-rotate-5', 'rotate-3', '-rotate-3', 'rotate-5'];
</script>

<svelte:head>
	<title>CHANDRA RAJESH — Robotics &amp; Automation Engineering Student</title>
</svelte:head>

<!-- Header -->
<div class="mb-10 flex items-center gap-3.5">
	<div class="grid size-11 place-items-center overflow-hidden rounded-full bg-[#e8d9c3] text-xl">
		{#if avatar}
			<img src={avatar} alt="Appunni" class="size-full object-cover" />
		{:else}
			🤖
		{/if}
	</div>
	<div>
		<b class="block text-base leading-tight font-medium">CHANDRA RAJESH</b>
		<small class="text-[13px] text-neutral-500">Robotics &amp; Automation Engineering Student</small>
	</div>
</div>

<!-- Intro -->
<p class="mb-6 text-[17px] leading-[1.7] sm:text-[18px]">
	<span class="font-serif text-[19px] sm:text-[21px]">Robotics Engineering Student.</span>
	I am someone with a <b class="font-semibold">passion</b> for
	<u class="decoration-red-600 underline-offset-4">mechanical</u> designs, dimensions, building and
	assembling of parts, <b class="font-semibold">making projects</b> that last an impact and a love
	for <b class="font-semibold">community</b> ✦
</p>
<p class="text-[17px] leading-[1.7] sm:text-[18px]">
	21, Final year Engineering undergrad at Adi Shankara Institute of Engineering and Technology,
	Kalady.
</p>

<!-- Projects -->
<h2 class="font-serif mt-20 mb-6 text-xl">Projects and Skills</h2>
<div class="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
	{#each projects.slice(0, 3) as p}
		<div class="{p.color} flex min-h-64 flex-col rounded-3xl p-5 text-neutral-900">
			<h3 class="mb-2.5 text-[15px] font-medium">{p.name}</h3>
			<p class="text-[13.5px] leading-snug font-light italic">{p.subtitle}</p>
			<hr class="my-3.5 border-t border-[#d6dc8c]" />
			<p class="text-[12.5px] leading-[1.6] font-light text-neutral-700">{p.desc}</p>
			<span class="mt-auto self-end pt-3 text-[15px] font-light">{p.year}</span>
		</div>
	{/each}
</div>
<a href="/archive" class="mt-4 inline-block text-[13px] text-neutral-500 hover:text-neutral-900">
	See Details → (Archived {projects.length})
</a>

<!-- Internships -->
<h2 class="font-serif mt-20 mb-7 text-xl">Internships</h2>
{#each jobs as j}
	<div class="mb-8 grid grid-cols-[80px_1fr] gap-3 sm:grid-cols-[120px_1fr] sm:gap-5">
		<div class="text-[14px]">{j.year}</div>
		<div>
			<h3 class="text-[16px] font-semibold">{j.title}</h3>
			<div class="text-[14px] text-neutral-500">{j.org}</div>
			<p class="mt-2 text-[13.5px] leading-[1.65] text-neutral-500">{j.desc}</p>
		</div>
	</div>
{/each}

<!-- Scrapbook -->
<h2 class="font-serif mt-20 mb-7 text-xl">Scrapbook.</h2>
<div class="flex flex-wrap justify-center gap-x-5 gap-y-14 pt-4 pb-8">
	{#each scrapbook as item, i}
		<div class="group relative w-32">
			<button
				type="button"
				aria-label={item.caption || `Scrapbook photo ${i + 1}`}
				class="{tilt[i % 4]} relative block h-40 w-32 cursor-pointer border-[6px] border-white bg-neutral-100 shadow outline outline-neutral-200 transition-transform duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-110 hover:rotate-0 hover:shadow-lg focus-visible:z-20 focus-visible:-translate-y-2 focus-visible:scale-110 focus-visible:rotate-0"
			>
				<!-- yellow tape -->
				<span
					class="absolute -top-3 left-1/2 z-10 h-5 w-14 -translate-x-1/2 -rotate-3 bg-[#f1d98a]/90 shadow-sm"
				></span>

				<!-- photo (clipped) -->
				<div class="size-full overflow-hidden">
					{#if item.src}
						<img src={item.src} alt="" class="size-full object-cover" />
					{/if}
				</div>
			</button>

			{#if item.caption}
				<p
					class="font-serif pointer-events-none absolute top-full left-1/2 mt-3.5 w-36 -translate-x-1/2 text-center text-[12.5px] leading-tight text-neutral-500 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
				>
					{item.caption}
				</p>
			{/if}
		</div>
	{/each}
</div>
<!-- Achievements -->
<h2 class="font-serif mt-20 mb-6 flex items-center gap-3 text-xl">
	Achievements
	<svg
		viewBox="0 0 60 64"
		class="size-10 rotate-10"
		fill="none"
		stroke="#2b2b2b"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<!-- marker fill, slightly off the outline -->
		<path
			d="M17 11 Q16 23 21 30 Q26 37 32 38 Q39 37 44 30 Q48 23 47 10 Q32 8 17 11 Z"
			fill="#f6dd7a"
			stroke="none"
		/>
		<path d="M22 57 Q32 54 42 57 L43 61 Q32 63 21 61 Z" fill="#f6dd7a" stroke="none" />
		<!-- cup -->
		<path d="M15 9 Q14 22 19 29 Q24 35 30 36 Q37 35 42 29 Q46 22 45 8 Q30 6 15 9" />
		<!-- handles -->
		<path d="M15 13 Q5 12 7 21 Q9 27 18 27" />
		<path d="M45 13 Q55 12 53 21 Q51 27 42 27" />
		<!-- stem -->
		<path d="M30 36 Q29 44 30 50" />
		<!-- base -->
		<path d="M20 55 Q30 52 40 55 L41 59 Q30 61 19 59 Z" />
		<!-- star -->
		<path d="M30 14 L32 19 L37 19.5 L33 22.5 L34.5 27.5 L30 24.5 L25.5 27.5 L27 22.5 L23 19.5 L28 19 Z" />
	</svg>
</h2>

{#each achievements as a}
	<p class="mb-2 flex items-baseline justify-between gap-6 text-[14.5px] leading-[1.55] text-neutral-600">
		<span>{a.text}</span>
		<span class="shrink-0 text-neutral-400">{a.year}</span>
	</p>
{/each}
<!-- Contact -->
<h2 class="font-serif mt-20 mb-3 text-2xl">Say hi.</h2>
<p class="text-[16px] leading-[1.8]">
	Mail me at <a href="mailto:{links.email}">{links.email}</a>
</p>
<p class="text-[16px] leading-[1.8]">
	I am also on <a href={links.linkedin}>Linkedin</a>, <a href={links.github}>GitHub</a> or
	<a href={links.cv} class="underline decoration-red-600 underline-offset-4">download my CV here :)</a>
</p>
<hr class="mt-10 border-neutral-200" />