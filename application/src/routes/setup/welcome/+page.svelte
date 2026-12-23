<script>
    import { onMount } from "svelte";
    import { goto } from "$app/navigation";
    onMount(() => {
      const timeOut = setTimeout(() => {
        goto('/app/home');
      }, 5000)
    })
</script>

<main class="page grid grid-cols-1 items-center">
    <div class="flex flex-col mx-auto">
        <div class="flex flex-col items-center w-100">
            <h1 class="text-3xl font-ui">Welcome</h1>
        </div>
    </div>
</main>