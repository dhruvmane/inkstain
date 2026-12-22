<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';
	import { onNavigate } from '$app/navigation';
	let { children }: LayoutProps = $props();

	onNavigate((navigation) => {
			if (!document.startViewTransition) return;
	
			return new Promise((resolve) => {
				document.startViewTransition(async () => {
					resolve();
					await navigation.complete;
				});
			});
		});
</script>

<div>
    {@render children()}
</div>
