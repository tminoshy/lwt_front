const baseUrl = import.meta.env.VITE_BASE_URL

async function apiFetch(url, options = {}) {
    const accessToken = localStorage.getItem('accessToken');
    console.log(baseUrl + url);

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(accessToken && { Authorization: `Bearer ${accessToken}`}),
            ...options.headers
        },
    };

    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    const response = await fetch(`${baseUrl}${url}`, config);

    if (response.status === 401) {
        window.location.href = '/login'
        return;
    }

    return response.json();
}

export const api = {
    get: (url, options) => apiFetch(url, {...options, method: 'GET'}),
    post: (url, body, options) => apiFetch(url, {...options, method: 'POST', body}),
    put: (url, body, options) => apiFetch(url, {...options, method: 'PUT', body}),
    delete: (url, options) => apiFetch(url, {...options, method: 'DELETE'})
}