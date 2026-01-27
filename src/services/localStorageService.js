const localStorageService = {

    setUserDataParam(user, key, value) {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');

        userData[user.email] = {
            ...userData[user.email],
            [key]: value,
        };

        localStorage.setItem('userData', JSON.stringify(userData));
    },

    getUserDataParam(user, key) {
        if (user) {
            return localStorage.getItem('userData')?.[user.email]?.[key];
        }
        return null;
    },

    syncPostStatisticsToStorage(user, key, isActive, postId) {
        const posts = this.getUserDataParam(user, key) ?? [];

        const index = posts.indexOf(postId);
        if (isActive && index === -1) {
            posts.push(postId);
        } else if (!isActive && index !== -1) {
            posts.splice(index, 1);
        }

        this.setUserDataParam(user, key, posts);
    },

    setTheme(theme) {
        localStorage.setItem('theme', JSON.stringify(theme));
    },

    getTheme() {
        return JSON.parse(localStorage.getItem('theme') || null)
    },

};

export default localStorageService;
