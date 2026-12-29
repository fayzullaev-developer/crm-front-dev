<script setup>
import Sidebar from "@/components/Sidebar.vue";
import ControlPanel from "@/components/ControlPanel.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useRouter} from "vue-router";
import {useAuthUserStore} from "@/stores/user/authUser.js";

const router = useRouter();
function logOut() {
    useAuthUserStore().logout()
    router.push("/login");
}
</script>

<template>
    <div class="col-sm-auto sticky-top sidebar-p">
        <Sidebar />
    </div>

    <div class="col mx-sm-4 mx-auto">
        <ControlPanel button-text="Chiqish" />
        <div class="mt-4">
            <FormButton @click="logOut()" text="Chiqish" class="mb-2" />
            <p>Bu yerda sozlamalar joylashadi</p>
        </div>
    </div>

</template>

<style scoped>

</style>