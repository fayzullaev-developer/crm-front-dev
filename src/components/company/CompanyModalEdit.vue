<script setup>
import {reactive, ref, watch} from "vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useToastStore} from "@/stores/toast/showToast.js";
import {useFetchCompanies} from "@/stores/company/getCompanies.js";
import {useChangeCompany} from "@/stores/company/changeCompany.js";

const toastStore = useToastStore()
const companyStore = useFetchCompanies()

const props = defineProps({
    company: {
        type: Object,
        default: null
    }
})

const isLoading = ref(false);
const formSubmitted = ref(false);
const closeModalBtn = ref(null)
const company = reactive({
    id: '',
    name: '',
    email: '',
    address: ''
})

watch(() => props.company,
    (newCompany) => {
        if (newCompany) {
            company.id = newCompany.id;
            company.name = newCompany.name;
            company.email = newCompany.email;
            company.address = newCompany.address;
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

    const editedCompany = {
        id: company.id,
        name: company.name,
        email: company.email,
        address: company.address,
    }

    useChangeCompany().companyChange(editedCompany.id, editedCompany)
        .then(() => {
            toastStore.showToast("Kompaniya muvaffaqiyatli o'zgartirildi!", 'success')

            companyStore.companiesGet()

            if (closeModalBtn.value) {
                closeModalBtn.value.click();
            }

            formSubmitted.value = false;
        })
        .catch((err) => {
            const errorMsg = err.response?.data?.detail;
            toastStore.showToast("Xatolik:\n" + errorMsg, 'fail')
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
                        Kompaniyani o'zgartirish
                    </h1>
                </div>
                <div class="modal-body">
                    <form
                        @submit.prevent = "edit($event)"
                        :class="{ 'was-validated': formSubmitted }"
                        novalidate
                    >
                        <div class="mb-3">
                            <label for="name" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Nomi<span class="text-p-blue">*</span>
                            </label>
                            <input type="text"
                                   v-model.trim="company.name"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="name"
                                   placeholder="Name" />
                            <div class="invalid-feedback">
                                Iltimos, kompaniya nomini kiriting.
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="email" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Email<span class="text-p-blue">*</span>
                            </label>
                            <input type="email"
                                   v-model.trim="company.email"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="email"
                                   placeholder="example@mail.com" />
                            <div class="invalid-feedback">
                                Iltimos, to'g'ri email kiriting.
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="address" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Manzili<span class="text-p-blue">*</span>
                            </label>
                            <input type="text"
                                   v-model.trim="company.address"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="address"
                                   placeholder="Address" />
                            <div class="invalid-feedback">
                                Iltimos, manzilni kiriting.
                            </div>
                        </div>
                        <div class="d-flex justify-content-center">
                            <FormButton
                                type="submit"
                                :loading = isLoading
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