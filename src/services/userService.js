import fetchTools from '../utils/fetchTools.js';

const USERS_URL = 'http://localhost:8080/api/users';

const userService = {
    async getAllUsers() {
        const data = await fetchTools.getResource(USERS_URL);
        return data.users;
    },

    async getCurrentUser(silent) {
        return fetchTools.getResource(`${USERS_URL}/me`, {}, silent);
    },

    async login(fields) {
        return fetchTools.createResource(`${USERS_URL}/login`, fields);
    },

    async createUser(email, password, rememberMe) {
        const newUser = {email, password, rememberMe}
        return fetchTools.createResource(`${USERS_URL}/signup`, newUser)
    },

    async updateUser(user) {
        return fetchTools.updateResource(USERS_URL, user.id, user)
    },

    async forgotPassword(email) {
        return fetchTools.createResource(`${USERS_URL}/forgot-password`, {email});
    },

    async resetPassword(token, password) {
        return fetchTools.createResource(`${USERS_URL}/reset-password/${token}`, {password});
    },

    async logout() {
        return fetchTools.createResource(`${USERS_URL}/logout`, {});
    },
};

export default userService;
