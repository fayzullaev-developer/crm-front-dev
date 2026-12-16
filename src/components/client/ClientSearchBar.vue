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
    <div class="row mt-1 g-2 justify-content-between">

        <div class="col-12 col-md">
            <div class="d-flex search">
                <img :src="searchIcon" alt="">
                <input
                    v-model="filters.name"
                    type="text"
                    class="align-middle"
                    placeholder="Mijozlarni qidirish" />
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
                    v-model="filters.company"
                    type="text"
                    class="align-middle"
                    placeholder="Ishlash joyini qidirish" />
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