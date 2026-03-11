<script>
    import './layout.css';
    import favicon from '$lib/assets/favicon.svg';
    import AppSidebar from "$lib/components/app-sidebar.svelte";
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";
    import { Separator } from "$lib/components/ui/separator/index.js";
    import { Toaster } from "$lib/components/ui/sonner/index.js";

    let { children } = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <title>KZSK Dashboard</title>
</svelte:head>

<Sidebar.Provider>
    <AppSidebar />
    <Toaster />
    <Sidebar.Inset>
        <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div class="flex items-center gap-2">
                <Sidebar.Trigger class="-ml-1" />
                <Separator orientation="vertical" class="mr-2 h-4" />
                <span class="text-sm font-medium text-muted-foreground">Onboarding CTF</span>
            </div>
        </header>

        <main class="flex flex-1 flex-col gap-4 p-4 pt-0">
            {@render children()}
        </main>
    </Sidebar.Inset>
</Sidebar.Provider>