import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";

export const useChangeCompany = defineStore(
    'changeCompany', () => {
        function companyChange(id, data) {
            return new Promise((resolve, reject) => {
                client.patch('companies/' + id, data)
                    .then((res) => {
                        console.log("Kompaniya muvaffaqiyatli o'zgartirildi")
                        resolve(res);
                    })
                    .catch((err) => {
                        console.log("Kompaniyani o'zgartirishda xatolik")
                        reject(err);
                    })
            })
        }

        return { companyChange };
    })