<script>
    // Components
    import InkstainLogo from "#lib/components/inkstain/Logo.svelte"
    import Photographs from "#lib/components/inkstain/Photographs.svelte";

    
    // SHADCN
   	import LoaderIcon from "@lucide/svelte/icons/loader";
    import { Button } from "#lib/components/ui/button/index.ts";
	import { Spinner } from "#lib/components/ui/spinner/index.ts";
</script>

<main class="page grid grid-cols-1 items-center">
    <div class="flex flex-col items-center mx-auto gap-2">
        <div class="w-120 rounded-md overflow-hidden">
            <Photographs />
        </div>
        <div class="flex flex-col items-center gap-2">
            <div class="w-75">
                <InkstainLogo />
            </div>
            <a href="/setup/choose-account">
                <Button disabled size="sm">
                    <Spinner data-icon="inline-start" />
                    Loading
                </Button>
            </a>
        </div>
    </div>
</main>