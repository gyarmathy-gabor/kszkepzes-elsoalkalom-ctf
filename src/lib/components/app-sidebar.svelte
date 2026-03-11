<script module>
	// sample data
	import {ShieldAlert, Terminal, Ticket} from "@lucide/svelte";

	const data = {
		navMain: [
			{
				title: "Challenges",
				items: [
					{
						title: "BKK Ticket Bypass",
						url: "/challenges/bkk",
						icon: Ticket,
					},
					{
						title: "Telekom Admin Leak",
						url: "/challenges/telekom",
						icon: ShieldAlert,
					},
				],
			},
			{
				title: "System",
				items: [
					{
						title: "Terminal",
						url: "/",
						icon: Terminal,
					}
				]
			}
		],
	};</script>

<script>
	import SearchForm from "./search-form.svelte";
	import VersionSwitcher from "./version-switcher.svelte";
	import * as Sidebar from "$lib/components/ui/sidebar/index.js";
	let { ref = $bindable(null), ...restProps } = $props();
</script>

<Sidebar.Root {...restProps} bind:ref>
	<Sidebar.Header>
		<div class="flex items-center gap-3 px-4 py-6">
			<div class="flex aspect-square size-25 items-center justify-center rounded-lg">
				<img src="/logo-transparent.png" alt="KZSK" class="h-full w-full object-contain" />
			</div>
			<div class="flex flex-col gap-0.5 leading-tight">
				<span class="font-bold text-sm tracking-tight text-zinc-900">KZSK Dashboard</span>
				<span class="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Anti KSZK Group</span>
			</div>
		</div>
	</Sidebar.Header>

	<Sidebar.Content>
		{#each data.navMain as group (group.title)}
			<Sidebar.Group>
				<Sidebar.GroupLabel>{group.title}</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each group.items as item (item.title)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton isActive={item.isActive}>
									{#snippet child({ props })}
										<a href={item.url} {...props} class="flex items-center gap-2">
											{#if item.icon}
												<svelte:component this={item.icon} size="16" />
											{/if}
											<span class="font-medium text-sm">{item.title}</span>
										</a>
									{/snippet}
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		{/each}
	</Sidebar.Content>
	<Sidebar.Rail />
</Sidebar.Root>