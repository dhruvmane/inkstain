<script>
    import imageLandscape from "#lib/assets/images/loading/landscape-00.jpg"
    import imageBuildings from "#lib/assets/images/loading/buildings-00.jpg"
    import { onMount } from "svelte";

    let photographs = [imageLandscape, imageBuildings]

    let dur = 10000;
    let currIndex = $state(0);

    onMount(() => {
      const interval = setInterval(() => {
        currIndex = (currIndex + 1) % photographs.length;
      }, dur)

      return () => clearInterval(interval);
    })
</script>

<div class="slideshow">
  {#each photographs as photo, i}
    <img
      src={photo}
      alt="Scenic"
      class:active={i === currIndex}
      aria-hidden={i !== currIndex}
    />
  {/each}
</div>

<style>
  .slideshow {
    display: grid;
    isolation: isolate;
  }

  img {
    grid-area: 1 / 1; /* stack all images in the same cell */
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 1.5s ease-in-out;
    mix-blend-mode: plus-lighter; /* prevents a dip in brightness mid-fade */
  }

  img.active {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
</style>