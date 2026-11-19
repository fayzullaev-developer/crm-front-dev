import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";

export const useChangeClient = defineStore(
    'changeClient', () => {
        function clientChange(id, data) {
            return new Promise((resolve, reject) => {
                client.patch('clients/' + id, data)
                    .then((res) => {
                        console.log("Mijoz muvaffaqiyatli o'zgartirildi")
                        resolve(res);
                    })
                    .catch((err) => {
                        console.log("Mijozni o'zgartirishda xatolik");
                        reject(err);
                    })
            })
        }

        return { clientChange };
    })