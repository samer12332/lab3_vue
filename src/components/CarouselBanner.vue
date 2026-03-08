<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('CarouselBanner mounted')
})

onUnmounted(() => {
  console.log('CarouselBanner unmounted')
})
</script>

<template>
  <div id="bannerCarousel" class="carousel slide mb-4">
    <div class="carousel-inner rounded">
      <div class="carousel-item active">
        <img
          src="https://eg.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/01/7341621/1.jpg?5299"
          class="d-block w-100 banner-img"
          alt="slide 1"
        />
      </div>
      <div class="carousel-item">
        <img
          src="https://runkeeper.com/cms/wp-content/uploads/sites/4/2021/04/SS23_GEL-CUMULUS-25_Highlight_CHIASI0016_SH09_03_FINAL.jpg"
          class="d-block w-100 banner-img"
          alt="slide 2"
        />
      </div>
      <div class="carousel-item">
        <img
          src="https://eg.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/36/5079331/1.jpg?9123"
          class="d-block w-100 banner-img"
          alt="slide 3"
        />
      </div>
    </div>

    <button
      class="carousel-control-prev"
      type="button"
      data-bs-target="#bannerCarousel"
      data-bs-slide="prev"
    >
      <span class="carousel-control-prev-icon"></span>
    </button>

    <button
      class="carousel-control-next"
      type="button"
      data-bs-target="#bannerCarousel"
      data-bs-slide="next"
    >
      <span class="carousel-control-next-icon"></span>
    </button>
  </div>
</template>

<style scoped>
.banner-img {
  height: 300px;
  object-fit: contain;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  padding: 20px;
}
</style>
