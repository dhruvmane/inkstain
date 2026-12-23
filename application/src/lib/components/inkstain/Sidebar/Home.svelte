<script>
    import Icon from "@iconify/svelte"
    import { page } from "$app/state"
    import InkstainLogo from "#lib/components/inkstain/Logo.svelte"

    // Placeholder routes: swap in your own
    const links = [
        { href: "/", label: "Home", icon: "lucide:house" },
        { href: "/documents", label: "Documents", icon: "lucide:file-text" },
        { href: "/shared", label: "Shared", icon: "lucide:users" },
        { href: "/templates", label: "Templates", icon: "lucide:layout-template" },
        { href: "/favorites", label: "Favorites", icon: "lucide:star" },
        { href: "/trash", label: "Trash", icon: "lucide:trash-2" },
    ]

    // Pass your own handlers from the parent
    let { onNewDocument, onSearch, onProfile } = $props()

    let collapsed = $state(false)

    // Remember the choice between visits
    $effect(() => {
        try { collapsed = localStorage.getItem("sidebar-collapsed") === "true" } catch {}
    })

    function toggle() {
        collapsed = !collapsed
        try { localStorage.setItem("sidebar-collapsed", String(collapsed)) } catch {}
    }

    const user = { name: "dhruv", avatar: "https://github.com/dhruvmane.png" }

    const isActive = (href) =>
        href === "/"
            ? page.url.pathname === "/"
            : page.url.pathname === href || page.url.pathname.startsWith(href + "/")

    const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-black/40"
</script>

<aside class="flex shrink-0 flex-col gap-4 overflow-hidden p-2 font-ui transition-[width] duration-200 motion-reduce:transition-none {collapsed ? 'w-14' : 'w-56'}">
    <div class="flex items-center {collapsed ? 'justify-center' : 'justify-between'}">
        {#if !collapsed}
            <a href="/" aria-label="Inkstain home" class="block w-24 rounded-lg p-2 {focusRing}">
                <InkstainLogo />
            </a>
        {/if}
        <button
            type="button"
            onclick={toggle}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            class="rounded-lg p-2.5 text-black/60 hover:bg-black/5 hover:text-black {focusRing}"
        >
            <Icon icon={collapsed ? "lucide:panel-left-open" : "lucide:panel-left-close"} class="size-4 shrink-0" aria-hidden="true" />
        </button>
    </div>

    <div class="flex flex-col gap-1">
        <button
            type="button"
            onclick={onNewDocument}
            title={collapsed ? "New document" : undefined}
            class="flex items-center justify-center gap-2 rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-black/80 {focusRing}"
        >
            <Icon icon="lucide:plus" class="size-4 shrink-0" aria-hidden="true" />
            <span class={collapsed ? "sr-only" : "truncate"}>New document</span>
        </button>
        <button
            type="button"
            onclick={onSearch}
            title={collapsed ? "Search" : undefined}
            class="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-black/60 hover:bg-black/5 hover:text-black {focusRing}"
        >
            <Icon icon="lucide:search" class="size-4 shrink-0" aria-hidden="true" />
            <span class={collapsed ? "sr-only" : "truncate"}>Search</span>
        </button>
    </div>

    <nav aria-label="Main" class="min-h-0 flex-1 overflow-y-auto">
        <ul class="flex flex-col gap-0.5">
            {#each links as { href, label, icon } (href)}
                <li>
                    <a
                        {href}
                        title={collapsed ? label : undefined}
                        aria-current={isActive(href) ? "page" : undefined}
                        class="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm transition-colors {focusRing}
                            {isActive(href)
                                ? 'bg-black/10 font-medium text-black'
                                : 'text-black/60 hover:bg-black/5 hover:text-black'}"
                    >
                        <Icon {icon} class="size-4 shrink-0" aria-hidden="true" />
                        <span class={collapsed ? "sr-only" : "truncate"}>{label}</span>
                    </a>
                </li>
            {/each}
        </ul>
    </nav>

    <a
        href="/settings"
        title={collapsed ? "Settings" : undefined}
        aria-current={isActive("/settings") ? "page" : undefined}
        class="-mb-2 flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm hover:bg-black/5 hover:text-black {focusRing}
            {isActive('/settings') ? 'bg-black/10 font-medium text-black' : 'text-black/60'}"
    >
        <Icon icon="lucide:settings" class="size-4 shrink-0" aria-hidden="true" />
        <span class={collapsed ? "sr-only" : "truncate"}>Settings</span>
    </a>

    <button
        type="button"
        onclick={onProfile}
        title={collapsed ? user.name : undefined}
        class="flex w-full items-center gap-2 rounded-xl border border-black/10 bg-black/5 p-[5px] text-left transition-colors hover:bg-black/10 {focusRing}"
    >
        <img class="size-7 rounded-full" src={user.avatar} alt="" />
        <span class={collapsed ? "sr-only" : "min-w-0 flex-1 truncate text-sm"}>{user.name}</span>
        {#if !collapsed}
            <Icon icon="lucide:chevrons-up-down" class="size-4 shrink-0 text-black/40" aria-hidden="true" />
        {/if}
    </button>
</aside>