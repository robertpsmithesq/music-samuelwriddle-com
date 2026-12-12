<script lang="ts">
	import type { Tone } from '$lib/data/site';

	type Props = {
		tone?: Tone;
		image?: string;
		label?: string;
		large?: boolean;
		eyebrow?: string;
		isNew?: boolean;
	};

	let {
		tone = 'red',
		image,
		label = 'Untitled',
		large = false,
		eyebrow,
		isNew = false
	}: Props = $props();
</script>

<div
	class={`song-art song-art-${tone} flex items-center justify-center ${large ? 'aspect-square' : 'h-48'}`}
>
	{#if image}
		<img src={image} alt={label} class="absolute inset-0 h-full w-full object-cover" />
	{:else}
		<div class="relative z-10 px-8 text-center">
			{#if eyebrow}
				<p class="text-muted mb-4 font-mono text-xs tracking-[0.35em] uppercase">
					{eyebrow}
				</p>
			{/if}
			<span class="text-5xl opacity-60" aria-hidden="true">♫</span>
		</div>
	{/if}
	{#if isNew}<span class="new-badge">New!</span>{/if}
</div>

<style>
	.song-art {
		position: relative;
	}

	.new-badge {
		position: absolute;
		top: 14px;
		right: 14px;
		z-index: 20;
		padding: 5px 11px;
		background: #e11d48;
		color: #fff;
		font-size: 0.8125rem;
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: 0.01em;
		white-space: nowrap;
		border-radius: 9999px;
		box-shadow:
			0 0 0 2px #080808,
			0 4px 10px rgb(0 0 0 / 0.45);
		transform: rotate(14deg);
		pointer-events: none;
	}
</style>
