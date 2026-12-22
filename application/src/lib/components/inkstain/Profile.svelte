<script lang="ts">
    // SHADCN
    import * as Tooltip from "#lib/components/ui/tooltip/index.ts"
</script>

<Tooltip.Provider>
    <Tooltip.Root>
        
        <Tooltip.Content side="bottom">
            <p class="font-ui">dhruv</p>
        </Tooltip.Content>
        <Tooltip.Trigger>
            <main class="group cursor-pointer p-2 outline outline-transparent group-hover:outline-yellow-200 duration-ui transition-all rounded-md flex flex-col items-center gap-2 w-fit">
                <img
                    class="rounded-full w-20 transition-all duration-ui"
                    alt="profile"
                    src="https://github.com/dhruvmane.png"
                />
            </main>
        </Tooltip.Trigger>
    </Tooltip.Root>
</Tooltip.Provider>