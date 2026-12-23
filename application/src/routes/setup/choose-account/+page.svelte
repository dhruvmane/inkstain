<script>
    import InkstainLogo from "#lib/components/inkstain/Logo.svelte"
    
    // components
    import Profile from "#lib/components/inkstain/Profile.svelte";

    // SHADCN
    
</script>

<main class="page grid grid-cols-1 items-center">
    <div class="flex flex-col mx-auto">
        <div class="flex flex-col items-center w-100">
            <div class="w-30">
                <InkstainLogo />
            </div>

            <h1 class="text-3xl font-ui">Choose an Account</h1>
        </div>

        <div class="py-10 mx-auto flex gap-2">
            <a href="/setup/welcome"><Profile /></a>
            <a href="/setup/welcome"><Profile /></a>
        </div>
    </div>
</main>