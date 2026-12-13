<script setup>
import {watch} from "vue";
import {useRoute} from "vue-router";
import {useFetchClients} from "@/stores/client/getClients.js";
import defaultClientAvatar from "@/assets/images/icons/client-active.svg"
import deleteIcon from "@/assets/images/icons/delete.svg"
import editIcon from "@/assets/images/icons/edit.svg"
import {timeAgo} from "@/utils/time.js"

defineProps({
    clients: {
        type: Array,
        required: true,
    }
})

defineEmits(['edit', 'delete'])

const clientStore = useFetchClients()
const host = import.meta.env.VITE_API_DOMEN
const route = useRoute();

watch(
    () => route.query.companyId,
    (value) => {
        if (value === undefined) {
            clientStore.clientsGet()
        } else {
            clientStore.clientsGet('/by-company?companyId=' + value)
        }
    },
    { immediate: true }
)

</script>

<template>
    <!-- Table -->
    <div class="table-responsive mt-3 shadow rounded-top">
        <table class="table mb-0 align-middle font-poppins fs-13">
            <thead class="p-3">
            <tr>
                <th scope="col" class="ps-3 ps-md-4 py-2 py-sm-3 align-middle text-break">
                    Mi<wbr>joz<wbr>lar<wbr> (Ism)
                </th>
                <th scope="col" class="py-2 py-sm-3 align-middle text-break">Email</th>
                <th scope="col" class="py-2 py-sm-3 align-middle text-break">Ish<wbr>lash jo<wbr>yi</th>
                <th scope="col" class="py-2 py-sm-3 align-middle text-break">So'ng<wbr>gi faol<wbr>lik</th>
                <th scope="col" class="pe-3 pe-md-4 py-2 py-sm-3 action-col"></th>
            </tr>
            </thead>
            <tbody>
            <tr
                v-for="client in clients"
                :key="client.id"
            >
                <td class="ps-3 ps-md-4 py-2 py-sm-3 w-23">
                    <img
                        v-if="client.image?.contentUrl"
                        class="rounded-circle me-3"
                        :src="host + client.image.contentUrl"
                        alt="Mijoz rasmi"
                        width="24"
                        height="24"
                    >
                    <img
                        v-else
                        class="me-3 avatar"
                        :src="defaultClientAvatar"
                        alt="Standart avatar"
                        width="24"
                        height="24"
                    >
                    <span class="fw-medium fs-15 text-p-muted text-break">{{ client.givenName }}</span>
                </td>
                <td class="py-2 py-sm-3 text-break">{{ client.email }}</td>
                <td class="py-2 py-sm-3 text-break">{{ client.company?.name || '-'}}</td>
                <td class="py-2 py-sm-3 text-break">{{ timeAgo(client.createdAt) }}</td>
                <td class="pe-3 pe-md-4 py-2 py-sm-3">
                    <div class="d-flex justify-content-evenly">
                        <button type="button"
                                @click="$emit('edit', client)"
                                class="img-btn">
                            <img :src="editIcon" alt="edit">
                        </button>
                        <button type="button"
                                @click="$emit('delete', client.id)"
                                class="img-btn">
                            <img :src="deleteIcon" alt="delete">
                        </button>
                    </div>
                </td>
            </tr>
            <tr v-if="clients.length === 0">
                <td colspan="5" class="text-center py-4 text-muted">
                    Hech qanday ma'lumot topilmadi
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
/* Table - start */
@media (min-width: 650px) {
    .action-col {
        width: 120px;
        min-width: 120px;
    }
}

table {
    table-layout: fixed;
    width: 100%;
}

th {
    font-weight: 500;
    opacity: 0.5;
    color: #334d6e;
}

td {
    font-weight: 400;
    color: #707683;
}

.img-btn {
    background: none;
    border: none;
    opacity: 0;
    pointer-events: none;
    outline: none;
    cursor: pointer;
    padding: 0;
    transition: opacity 0.2s ease, transform 0.1s ease;
}

.img-btn:active {
    transform: scale(0.92);
    filter: brightness(0.8);
}

tbody tr:hover .img-btn,
tbody tr:focus-within .img-btn {
    opacity: 1;
    pointer-events: auto;
}
/* Table - end */

</style>