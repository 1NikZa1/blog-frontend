const fetchTools = {
    async getResource(url, params = {}) {
        const urlObj = new URL(url);

        Object.entries(params)
            .forEach(([key, value]) => value && urlObj.searchParams.append(key, value));

        const response = await fetch(urlObj, {credentials: 'include'});
        return await response.json();
    },


    async createResource(url, objToCreate) {

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(objToCreate),
            credentials: 'include',
        });

        return await response.json();
    },

    async updateResource(url, id, objToModify) {

        const response = await fetch(`${url}/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(objToModify),
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });

        return await response.json();
    },

    async deleteResource(url, id) {
        const response = await fetch(`${url}/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        return await response.json();
    },
}

export default fetchTools;
