<script setup>
import {computed, reactive, ref, watch} from "vue";
import {useRoute} from "vue-router";
import FormButton from "@/components/tags/FormButton.vue";
import {useToastStore} from "@/stores/toast/showToast.js";
import {useFetchCompanies} from "@/stores/company/getCompanies.js";
import {useChangeClient} from "@/stores/client/changeClient.js";
import {useFetchClients} from "@/stores/client/getClients.js";

const toastStore = useToastStore()
const clientStore = useFetchClients()
const route = useRoute();

const props = defineProps({
    client: {
        type: Object,
        default: null
    }
})

const companies = computed(() => useFetchCompanies().state.companies)
const isLoading = ref(false);
const formSubmitted = ref(false);
const closeModalBtn = ref(null)
const client = reactive({
    id: '',
    name: '',
    email: '',
    companyId: ''
})

watch(
    () => props.client,
    (newClient) => {
        if (newClient) {
            client.id = newClient.id;
            client.name = newClient.givenName;
            client.email = newClient.email;
            client.companyId = newClient.company?.id || '';
        }
    },
    { immediate: true }
);

function edit(event) {
    const form = event.target;
    if (!form.checkValidity()) {
        formSubmitted.value = true;
        return;
    }

    isLoading.value = true;

    const editedClient = {
        id: client.id,
        givenName: client.name,
        email: client.email,
        company: '/api/companies/' + client.companyId,
    }

    useChangeClient().clientChange(editedClient.id, editedClient)
        .then(() => {
            toastStore.showToast("Mijoz muvaffaqiyatli o'zgartirildi!", 'success')

            const companyId = route.query.companyId
            if (companyId === undefined) {
                clientStore.clientsGet()
            } else {
                clientStore.clientsGet('/by-company?companyId=' + companyId)
            }

            if (closeModalBtn.value) {
                closeModalBtn.value.click();
            }

            formSubmitted.value = false;
        })
        .catch((err) => {
            const errorMsg = err.response?.data?.detail;
            toastStore.showToast("Xatolik:\n" + errorMsg, 'fail')

            if (closeModalBtn.value) {
                closeModalBtn.value.click();
            }
        })
        .finally(() => {
            isLoading.value = false;
        })
}

</script>

<template>
    <!-- Modal for edit -->
    <div class="modal fade bg-white bg-opacity-75"
         id="modalChange"
         tabindex="-1"
         aria-labelledby="modalChangeLabel"
         aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-width mx-auto">
            <div class="modal-content rounded-0 shadow border-0">
                <div class="modal-header justify-content-center">
                    <h1 class="modal-title font-poppins fw-semibold fs-13" id="modalChangeLabel">
                        O'zgartirish
                    </h1>
                </div>
                <div class="modal-body">
                    <form
                        @submit.prevent="edit($event)"
                        :class="{ 'was-validated': formSubmitted }"
                        novalidate
                    >
                        <div class="mb-3">
                            <label for="name" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Ism<span class="text-p-blue">*</span>
                            </label>
                            <input type="text"
                                   v-model.trim="client.name"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="name"
                                   placeholder="Name" />
                            <div class="invalid-feedback">
                                Iltimos, ismni kiriting.
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="email" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Email<span class="text-p-blue">*</span>
                            </label>
                            <input type="email"
                                   v-model.trim="client.email"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="email"
                                   placeholder="example@mail.com" />
                            <div class="invalid-feedback">
                                Iltimos, to'g'ri email kiriting.
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="workplace" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Ishlash joyi<span class="text-p-blue">*</span>
                            </label>
                            <select
                                v-model="client.companyId"
                                required
                                name="workplace"
                                id="workplace"
                                class="form-select rounded-2 font-poppins fw-normal fs-14"
                            >
                                <option value="">Tanlang</option>
                                <option
                                    v-for="company in companies"
                                    :key="company.id"
                                    :value="company.id"
                                >
                                    {{ company.name }}
                                </option>
                            </select>
                            <div class="invalid-feedback">
                                Iltimos, ishlash joyini tanlang.
                            </div>
                        </div>
                        <div class="d-flex justify-content-center">
                            <FormButton
                                type="submit"
                                :loading="isLoading"
                                text="O'zgartirish"
                                class="rounded-1 btn-modal font-poppins fw-normal fs-13"
                            />
                            <button
                                type="button"
                                ref="closeModalBtn"
                                data-bs-dismiss="modal"
                                class="d-none">
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped>

</style>