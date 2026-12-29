import {defineStore} from "pinia";
import {jwtDecode} from "jwt-decode";
import {ref} from "vue";

export const useAuthUserStore = defineStore(
    'authUser', () => {
        const authUserEmail = ref('');

        function setUserFromToken(token) {
            if (!token) {
                authUserEmail.value = '';
                return
            }

            try {
                const decoded = jwtDecode(token)
                authUserEmail.value = decoded.username || ''
            } catch (error) {
                authUserEmail.value = '';
                localStorage.removeItem('token');
            }
        }

        const token = localStorage.getItem('token');
        setUserFromToken(token);

        function login(newToken) {
            localStorage.setItem('token', newToken);
            setUserFromToken(newToken)
        }

        function logout() {
            localStorage.removeItem('token');
            authUserEmail.value = '';
        }

        return {authUserEmail, login, logout};
    }
)