<script lang="ts">
	type Props = {
		src: string;
		title: string;
		compact?: boolean;
	};

	let { src, title, compact = false }: Props = $props();
</script>

<audio
	class={`audio-player ${compact ? 'audio-player-compact' : ''}`}
	controls
	preload="metadata"
	{src}
	aria-label={`Play ${title}`}
>
	Your browser does not support the audio element.
</audio>

<style>
	.audio-player {
		display: block;
		width: 100%;
		min-width: 0;
		border-radius: 0.5rem;
		color-scheme: dark;
	}

	.audio-player:focus-visible {
		outline: 2px solid var(--color-blue);
		outline-offset: 3px;
	}

	.audio-player::-webkit-media-controls-panel {
		background: rgb(24 24 24);
	}

	.audio-player::-webkit-media-controls-current-time-display,
	.audio-player::-webkit-media-controls-time-remaining-display {
		color: white;
		text-shadow: none;
	}

	/*
	 * Native <audio> on iOS Safari does not fill a CSS-sized box. A border plus
	 * a short fixed height (2.5rem / 2.75rem) leaves a visible gap above and
	 * below the controls — iOS lays out media controls at ~50pt (or a shorter
	 * compact bar) inset from the element's border box.
	 *
	 * Desktop Chromium/Firefox paint the media-controls panel flush with the
	 * element, so the compact framed look is safe there. On coarse pointers,
	 * skip the extra frame and let the UA size the widget.
	 */
	@media (hover: hover) and (pointer: fine) {
		.audio-player {
			height: 2.75rem;
			border: 1px solid rgb(255 255 255 / 0.12);
			background: rgb(255 255 255 / 0.08);
		}

		.audio-player-compact {
			height: 2.5rem;
		}
	}
</style>
