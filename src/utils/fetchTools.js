import toast from "react-hot-toast";

const handleResponse = async (response, silent = false) => {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const message = data.message || "Server error";
        if (!silent) {
            toast.error(message);
        }
        throw new Error(message);
    }
    return data;
};


const fetchTools = {
    async getResource(url, params = {}, silent = false) {
        const urlObj = new URL(url);

        Object.entries(params)
            .forEach(([key, value]) => value && urlObj.searchParams.append(key, value));

        const response = await fetch(urlObj, {credentials: 'include'});
        return handleResponse(response, silent);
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

        return handleResponse(response);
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

        return handleResponse(response);
    },

    async deleteResource(url, id) {
        const response = await fetch(`${url}/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        return handleResponse(response);
    },
}

export default fetchTools;
