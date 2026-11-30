<script>
	import { onMount } from 'svelte';

	let plane;

	onMount(() => {
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

		let target = 0; // scroll progress 0..1
		let p = 0; // smoothed progress
		let prevP = 0;
		let dir = 1; // 1 = scrolling down, -1 = scrolling up
		let face = 0; // 0 = facing right, 180 = facing left
		let faceTarget = 0;
		let pitch = 0;
		let raf;

		const read = () => {
			const max = document.documentElement.scrollHeight - innerHeight;
			target = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
		};

		const frame = (t) => {
			// follow the scroll with a little lag so it feels like gliding
			p += (target - p) * (reduce ? 1 : 0.05);
			const dp = p - prevP;
			prevP = p;
			if (Math.abs(dp) > 0.00004) dir = dp > 0 ? 1 : -1;

			const w = innerWidth;
			const h = innerHeight;
			const amp = Math.min(w * 0.3, 220); // how far it swings sideways
			const k = Math.PI * 2 * 1.5; // 1.5 S-curves over the page

			const x = Math.sin(p * k) * amp;
			const y = h * 0.14 + p * h * 0.72;

			// velocity along the path
			const vx = Math.cos(p * k) * amp * k * 0.3 * dir;
			const vy = h * 0.72 * dir;

			// face the way it is moving sideways (hold direction near the turning points)
			if (Math.abs(vx) > 8) faceTarget = vx > 0 ? 0 : 180;
			face += (faceTarget - face) * (reduce ? 1 : 0.08);
			const facing = Math.cos((face * Math.PI) / 180); // +1 right, -1 left

			// nose down when falling, nose up when climbing
			const slope = clamp((Math.atan2(vy, Math.max(Math.abs(vx), 1)) * 180) / Math.PI, -35, 35);
			pitch += (slope * facing - pitch) * 0.1;

			// gentle hover when idle
			const bob = reduce ? 0 : Math.sin(t / 700) * 6;
			const sway = reduce ? 0 : Math.sin(t / 1100) * 3;

			plane.style.transform = `translate(-50%, -50%) translate(${x}px, ${y + bob}px) rotate(${pitch + sway}deg) rotateY(${face}deg)`;
			raf = requestAnimationFrame(frame);
		};

		read();
		p = prevP = target;
		addEventListener('scroll', read, { passive: true });
		addEventListener('resize', read);
		raf = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(raf);
			removeEventListener('scroll', read);
			removeEventListener('resize', read);
		};
	});
</script>

<div class="pointer-events-none fixed inset-0 z-30" style="perspective: 700px;" aria-hidden="true">
	<div
		bind:this={plane}
		class="absolute top-0 left-1/2 w-24 will-change-transform"
		style="transform-style: preserve-3d; filter: drop-shadow(0 6px 8px rgba(120, 160, 200, 0.35));"
	>
		<!-- side view, nose pointing right -->
		<svg viewBox="0 0 140 60" class="block w-full">
			<!-- far wing -->
			<polygon points="138,30 10,10 64,30" fill="#eaf4fb" />
			<!-- near wing -->
			<polygon points="138,30 64,30 4,37" fill="#c3dcf0" />
			<!-- keel -->
			<polygon points="124,31 64,30 32,52" fill="#a5c6e4" />
			<!-- crease -->
			<line x1="138" y1="30" x2="64" y2="30" stroke="#8fb4d6" stroke-width="0.8" />
		</svg>
	</div>
</div>