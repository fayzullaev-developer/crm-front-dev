<script setup>
import {useFetchUsers} from "@/stores/user/getUsers.js";
import defaultUserAvatar from "@/assets/images/icons/user-active.svg"
import deleteIcon from "@/assets/images/icons/delete.svg"
import deleteInactiveIcon from "@/assets/images/icons/delete-inactive.svg"
import editIcon from "@/assets/images/icons/edit.svg"
import {timeAgo} from "@/utils/time.js";
import {useAuthUserStore} from "@/stores/user/authUser.js";
import {computed} from "vue";

const authUserStore = useAuthUserStore()
const currentUserEmail = computed(() => authUserStore.authUserEmail);

defineProps({
    users: {
        type: Array,
        required: true,
    }
})

defineEmits(['edit', 'delete'])

const userStore = useFetchUsers()

userStore.usersGet()
const host = import.meta.env.VITE_API_DOMEN
</script>

<template>
    <!-- Table -->
    <div class="table-responsive mt-3 shadow rounded-top">
        <table class="table mb-0 align-middle font-poppins fs-13">
            <thead class="p-3">
            <tr>
                <th scope="col"
                    class="ps-3 ps-md-4 py-2 py-sm-3 align-middle text-break">
                    Foy<wbr>da<wbr>la<wbr>nuv<wbr>chi<wbr>lar
                </th>
                <th scope="col" class="py-2 py-sm-3 align-middle text-break">Email</th>
                <th scope="col" class="py-2 py-sm-3 align-middle text-break">Pa<wbr>rol</th>
                <th scope="col" class="py-2 py-sm-3 align-middle text-break">So'ng<wbr>gi faol<wbr>lik</th>
                <th scope="col" class="pe-3 pe-md-4 py-2 py-sm-3 action-col"></th>
            </tr>
            </thead>
            <tbody>
            <tr
                v-for="user in users"
                :key="user.id"
            >
                <td class="ps-3 ps-md-4 py-2 py-sm-3 w-23">
                    <img
                        v-if="user.image?.contentUrl"
                        class="rounded-circle me-3"
                        :src="host + user.image.contentUrl"
                        alt=""
                        width="24"
                        height="24"
                    >
                    <img
                        v-else
                        class="me-3 avatar"
                        :src="defaultUserAvatar"
                        alt="Standart avatar"
                        width="24"
                        height="24"
                    >
                    <span class="fw-medium fs-15 text-p-muted text-break">{{ user.givenName }}</span>
                </td>
                <td class="py-2 py-sm-3 text-break">{{ user.email }}</td>
                <td class="py-2 py-sm-3 text-break">{{ user.passwordVisible }}</td>
                <td class="py-2 py-sm-3 text-break">{{ timeAgo(user.lastActivityAt) }}</td>
                <td class="pe-3 pe-md-4 py-2 py-sm-3">
                    <div class="d-flex justify-content-evenly">
                        <button type="button"
                                @click="$emit('edit', user)"
                                class="img-btn">
                            <img :src="editIcon" alt="edit">
                        </button>
                        <button type="button"
                                @click="$emit('delete', user.id)"
                                :disabled = " currentUserEmail === user.email "
                                class="img-btn">
                            <img :src="currentUserEmail === user.email ? deleteInactiveIcon : deleteIcon"
                                 alt="delete">
                        </button>
                    </div>
                </td>
            </tr>
            <tr v-if="users.length === 0">
                <td colspan="5" class="text-center py-4 text-muted">
                    Hech qanday ma'lumot topilmadi
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>

</style>