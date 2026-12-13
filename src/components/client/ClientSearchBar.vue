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
/* Search - start */
.search {
    width: auto;
    height: 42px;
    background-color: #fff;
    box-shadow: 0 1px 6px 0 rgb(0, 0, 0, 25%);
}

.search img {
    margin: 11px 12px 11px 18px;
}

.search input {
    flex-grow: 1;
    border: none;
    font-size: 12px;
}

.search input::placeholder {
    font-family: 'Poppins', sans-serif;
    font-size: 12px;
}
/* Search - end */

</style>