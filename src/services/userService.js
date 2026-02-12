import fetchTools from '../utils/fetchTools.js';

const USERS_URL = 'http://localhost:8080/users';

const userService = {
    async getAllUsers() {
        return (await fetchTools.getResource(USERS_URL)).users;
    },

    async getCurrentUser() {
        return await fetchTools.getResource(`${USERS_URL}/me`);
    },

    async getUsersByFields(fields) {
        return await fetchTools.createResource(`${USERS_URL}/login`, fields);
    },

    async createUser(email, password, rememberMe) {
        const newUser = {email, password, rememberMe}
        return await fetchTools.createResource(`${USERS_URL}/signup`, newUser)
    },

    async updateUser(user) {
        return await fetchTools.updateResource(USERS_URL, user.id, user)
    },

    async logout() {
        return await fetch(`${USERS_URL}/logout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
        });
    },
};

export default userService;
