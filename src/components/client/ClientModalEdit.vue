<script setup>
import {useToastStore} from "@/stores/toast/showToast.js";
import {useFetchCompanies} from "@/stores/company/getCompanies.js";
import {reactive, ref, watch} from "vue";
import FormButton from "@/components/tags/FormButton.vue";

const toastStore = useToastStore()

const props = defineProps({
    client: {
        type: Object,
        default: null
    }
})

function log(arg) {
    console.log(arg)
}

const isLoading = ref(false);
const formSubmitted = ref(false);
const closeModalBtn = ref(null)
const editedClient = reactive({
    id: '',
    name: '',
    email: '',
    companyId: ''
})

watch(
    () => props.client,
    (newClient) => {
        if (newClient) {
            editedClient.id = newClient.id;
            editedClient.name = newClient.givenName;
            editedClient.email = newClient.email;
            editedClient.companyId = newClient.company?.id;
        }
    }
);

function edit(event) {
    const form = event.target;
    if (!form.checkValidity()) {
        formSubmitted.value = true;
        return;
    }

    isLoading.value = true;

    // ...
}

// const handleEdit = () => {
//     // API request...
//
//     toastStore.show("Mijoz muvaffaqiyatli o'zgartirildi!")
// }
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
                                   v-model.trim="editedClient.name"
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
                                   v-model.trim="editedClient.email"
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
                                v-model="editedClient.companyId"
                                required
                                name="workplace"
                                id="workplace"
                                class="form-select rounded-2 font-poppins fw-normal fs-14"
                            >
                                <option value="">Tanlang</option>
                                <option
                                    v-for="company in useFetchCompanies().state.companies"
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