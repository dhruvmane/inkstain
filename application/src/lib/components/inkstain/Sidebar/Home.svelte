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

    const user = { name: "dhruv", avatar: "https://github.com/dhruvmane.png" }

    const isActive = (href) =>
        href === "/"
            ? page.url.pathname === "/"
            : page.url.pathname === href || page.url.pathname.startsWith(href + "/")

    const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-black/40"
</script>

<aside class="flex w-56 shrink-0 flex-col gap-4 p-2 font-ui">
    <a href="/" aria-label="Inkstain home" class="block w-24 rounded-lg p-2 {focusRing}">
        <InkstainLogo />
    </a>

    <div class="flex flex-col gap-1">
        <button
            type="button"
            onclick={onNewDocument}
            class="flex items-center justify-center gap-2 rounded-lg bg-black px-2.5 py-2 text-sm font-medium text-white hover:bg-black/80 {focusRing}"
        >
            <Icon icon="lucide:plus" class="size-4" aria-hidden="true" />
            New document
        </button>
        <button
            type="button"
            onclick={onSearch}
            class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-black/60 hover:bg-black/5 hover:text-black {focusRing}"
        >
            <Icon icon="lucide:search" class="size-4" aria-hidden="true" />
            Search
        </button>
    </div>

    <nav aria-label="Main" class="min-h-0 flex-1 overflow-y-auto">
        <ul class="flex flex-col gap-0.5">
            {#each links as { href, label, icon } (href)}
                <li>
                    <a
                        {href}
                        aria-current={isActive(href) ? "page" : undefined}
                        class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors {focusRing}
                            {isActive(href)
                                ? 'bg-black/10 font-medium text-black'
                                : 'text-black/60 hover:bg-black/5 hover:text-black'}"
                    >
                        <Icon {icon} class="size-4 shrink-0" aria-hidden="true" />
                        {label}
                    </a>
                </li>
            {/each}
        </ul>
    </nav>

    <a
        href="/settings"
        aria-current={isActive("/settings") ? "page" : undefined}
        class="-mb-2 flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm hover:bg-black/5 hover:text-black {focusRing}
            {isActive('/settings') ? 'bg-black/10 font-medium text-black' : 'text-black/60'}"
    >
        <Icon icon="lucide:settings" class="size-4" aria-hidden="true" />
        Settings
    </a>

    <button
        type="button"
        onclick={onProfile}
        class="flex w-full items-center gap-2 rounded-xl border border-black/10 bg-black/5 p-1.5 text-left transition-colors hover:bg-black/10 {focusRing}"
    >
        <img class="size-7 rounded-full" src={user.avatar} alt="" />
        <span class="min-w-0 flex-1 truncate text-sm">{user.name}</span>
        <Icon icon="lucide:chevrons-up-down" class="size-4 shrink-0 text-black/40" aria-hidden="true" />
    </button>
</aside>