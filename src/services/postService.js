import fetchTools from '../utils/fetchTools.js';

const POSTS_URL = 'http://localhost:8080/api/posts';

const postService = {

    async getPosts(searchParams, page, limit) {
        const params = {};

        if (searchParams?.query) {
            params.title = searchParams.query;
        }

        if (searchParams?.sort) {
            params._sort = `statistics.${searchParams.sort}`;
            if (searchParams.order === 'desc') {
                params._sort = `-${params._sort}`;
            }
        }

        params._page = page;
        params._per_page = limit;

        const urlObj = new URL(POSTS_URL);

        Object.entries(params).forEach(([key, value]) => {
            if (value) urlObj.searchParams.append(key, value);
        });

        try {
            const data = await fetchTools.getResource(POSTS_URL, params);

            return {
                data: data.data,
                lastPage: data.last
            };
        } catch (err) {
            return {error: err.message};
        }
    },

    async getFavoritePosts(silent) {
        return fetchTools.getResource(`${POSTS_URL}/favorites/me`, {}, silent);
    },

    async toggleFavoritePost(id) {
        return fetchTools.createResource(`${POSTS_URL}/${id}/favorite`, {});
    },

    async getPostsByFields(fields) {
        return fetchTools.getResource(POSTS_URL, fields);
    },

    async deletePost(postId) {
        return fetchTools.deleteResource(POSTS_URL, postId)
    },

    async createPost(post) {
        return fetchTools.createResource(POSTS_URL, post)
    },

    async updatePost(post) {
        return fetchTools.updateResource(POSTS_URL, post.id, post)
    },
};

export default postService;
