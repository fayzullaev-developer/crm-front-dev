<script setup>
import {computed, reactive, ref} from "vue";
import {Modal} from "bootstrap"
import Sidebar from "@/components/Sidebar.vue";
import ControlPanel from "@/components/ControlPanel.vue";
import ModalDelete from "@/components/ModalDelete.vue";
import ToastNotification from "@/components/ToastNotification.vue";
import CompanySearchBar from "@/components/company/CompanySearchBar.vue";
import CompanyTable from "@/components/company/CompanyTable.vue";
import CompanyModalAdd from "@/components/company/CompanyModalAdd.vue";
import CompanyModalEdit from "@/components/company/CompanyModalEdit.vue";
import {useFetchCompanies} from "@/stores/company/getCompanies.js";
import {useDeleteCompany} from "@/stores/company/deleteCompany.js";
import {useToastStore} from "@/stores/toast/showToast.js";
import {timeAgo} from "@/utils/time.js";

const companyStore = useFetchCompanies()
const companyDeleteStore = useDeleteCompany()
const toastStore = useToastStore()

const deleting = ref(null)
const selectedCompanyData = ref({})

const filters = reactive({
    name: '',
    email: '',
    address: '',
    activity: ''
})

const filteredCompanies = computed(() => {
    const list = companyStore.state.companies || []

    return list.filter(company => {
        const nameMatch = (company.name || '')
            .toLowerCase()
            .includes(filters.name.toLowerCase().trim());

        const emailMatch = (company.email || '')
            .toLowerCase()
            .includes(filters.email.toLowerCase().trim());

        const addressMatch = (company.address || '')
            .toLowerCase()
            .includes(filters.address.toLowerCase().trim());

        const activityText = timeAgo(company.createdAt) || ''
        const activityMatch = activityText
            .toLowerCase()
            .includes(filters.activity.toLowerCase().trim());

        return nameMatch && emailMatch && addressMatch && activityMatch
    })
})

function remove(id) {
    deleting.value = id

    const modalDel = document.getElementById('modalDelete')
    if (modalDel) {
        const modalInstance = Modal.getOrCreateInstance(modalDel)
        modalInstance.show()
    }
}

function selectForEdit(company) {
    selectedCompanyData.value = company;

    const modalChange = document.getElementById("modalChange")
    if (modalChange) {
        const modalInstance = Modal.getOrCreateInstance(modalChange)
        modalInstance.show()
    }
}

function onConfirm() {
    if (!deleting.value) return

    companyDeleteStore.companyDelete(deleting.value)
        .then(() => {
            toastStore.showToast("Kompaniya muvaffaqiyatli o'chirildi!", 'success')

            companyStore.companiesGet()
        })
        .catch((err) => {
            const errorMsg = err.response?.data?.detail
            toastStore.showToast("Kompaniyani o'chirishda xatolik:\n" + errorMsg, 'fail')
        })
        .finally(() => {
            deleting.value = null
        })
}

</script>

<template>
    <div class="col-sm-auto sticky-top sidebar-p">
        <Sidebar />
    </div>

    <div class="col mx-sm-4 mx-auto">
        <ControlPanel  button-text="Kompaniya qo'shish"/>
        <CompanySearchBar :filters="filters" />
        <CompanyTable :companies="filteredCompanies" @delete="remove" @edit="selectForEdit" />
    </div>

    <CompanyModalAdd />
    <CompanyModalEdit :company="selectedCompanyData" />
    <ModalDelete @confirm="onConfirm" />
    <ToastNotification />

</template>

<style scoped>

</style>