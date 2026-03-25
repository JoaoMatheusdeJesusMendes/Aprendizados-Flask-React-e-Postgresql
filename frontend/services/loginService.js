const API = 'http://localhost:3000/api';

export const login = async (username, password) => {

    const response = await fetch('${API}/login', {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    })

    if (!response.ok) {
        throw new Error('Login failed');
    }
    return await response.json()
}