const URL = 'http://127.0.0.1:8000';

export async function register(data) {
    const res = await fetch(
        `${URL}/auth/register`,

        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify(data),
        },
    );

    return res.json();
}

export async function login(data) {
    const res = await fetch(
        `${URL}/auth/login`,

        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify(data),
        },
    );

    return res.json();
}
