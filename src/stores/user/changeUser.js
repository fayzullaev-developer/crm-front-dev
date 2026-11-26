import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";

export const useChangeUser = defineStore(
    'changeUser', () => {
        function userChange(id, data) {
            return new Promise((resolve, reject) => {
                client.patch('users/' + id, data)
                    .then((res) => {
                        console.log("Foydalanuvchi muvaffaqiyatli o'zgartirildi")
                        resolve(res);
                    })
                    .catch((err) => {
                        console.log("Foydalanuvchini o'zgartirishda xatolik");
                        reject(err);
                    })
            })
        }

        return { userChange };
    })