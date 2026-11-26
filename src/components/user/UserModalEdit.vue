<script setup>
import {useToastStore} from "@/stores/toast/showToast.js";
import {useFetchUsers} from "@/stores/user/getUsers.js";
import {reactive, ref, watch} from "vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useChangeUser} from "@/stores/user/changeUser.js";

const toastStore = useToastStore()
const userStore = useFetchUsers()

const props = defineProps({
    user: {
        type: Object,
        default: null
    }
})

const isLoading = ref(false);
const formSubmitted = ref(false);
const closeModalBtn = ref(null);
const user = reactive({
    id: '',
    givenName: '',
    email: '',
    password: '',
})

watch(() => props.user,
    (newUser) => {
        if (newUser) {
            user.id = newUser.id;
            user.givenName = newUser.givenName;
            user.email = newUser.email;
            user.password = newUser.passwordVisible;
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

    const editedUser = {
        id: user.id,
        givenName: user.givenName,
        email: user.email,
        password: user.password,
    }

    useChangeUser().userChange(editedUser.id, editedUser)
        .then(() => {
            toastStore.showToast("Foydalanuvchi muvaffaqiyatli o'zgartirildi!", 'success');

            userStore.usersGet()

            if (closeModalBtn.value) {
                closeModalBtn.value.click();
            }

            formSubmitted.value = false;
        })
        .catch((err) => {
            const errorMsg = err.response?.data?.detail;
            toastStore.showToast("Xatolik:\n" + errorMsg, 'fail');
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
                                   v-model.trim="user.givenName"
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
                                   v-model.trim="user.email"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="email"
                                   placeholder="example@mail.com" />
                            <div class="invalid-feedback">
                                Iltimos, to'g'ri email kiriting.
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="password" class="col-form-label pt-1 font-poppins fw-normal fs-14">
                                Parol<span class="text-p-blue">*</span>
                            </label>
                            <input type="text"
                                   v-model="user.password"
                                   required
                                   class="form-control rounded-2 font-poppins fw-normal fs-14"
                                   id="password"
                                   placeholder="Parol" />
                            <div class="invalid-feedback">
                                Iltimos, parolni kiriting.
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