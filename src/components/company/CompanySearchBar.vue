<script setup>
import searchIcon from "@/assets/images/icons/search.svg"

defineProps({
    filters: {
        type: Object,
        required: true
    }
})
</script>

<template>
    <!-- Searching -->
    <div class="row mt-2 g-2 justify-content-between">

        <div class="col-12 col-md">
            <div class="d-flex search">
                <img :src="searchIcon" alt="">
                <input
                    v-model="filters.name"
                    type="text"
                    class="align-middle"
                    placeholder="Kompaniyani qidirish" />
            </div>
        </div>

        <div class="col-12 col-md">
            <div class="d-flex search">
                <img :src="searchIcon" alt="">
                <input
                    v-model="filters.email"
                    type="text"
                    class="align-middle"
                    placeholder="Emailni qidirish" />
            </div>
        </div>

        <div class="col-12 col-md">
            <div class="d-flex search">
                <img :src="searchIcon" alt="">
                <input
                    v-model="filters.address"
                    type="text"
                    class="align-middle"
                    placeholder="Manzilni qidirish" />
            </div>
        </div>

        <div class="col-12 col-md">
            <div class="d-flex search">
                <img :src="searchIcon" alt="">
                <input
                    v-model="filters.activity"
                    type="text"
                    class="align-middle"
                    placeholder="So'nggi faollikni qidirish" />
            </div>
        </div>

    </div>

</template>

<style scoped>

</style>