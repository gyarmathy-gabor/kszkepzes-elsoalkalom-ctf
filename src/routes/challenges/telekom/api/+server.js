import { json } from '@sveltejs/kit';

export async function POST({ request }) {
    const data = await request.json();
    const { username, password} = data;

    if(username === 'bal' && password==='1fourall'){
        return json({
            success: true,
            message: "Successful Login!",
            flag: "SECURITEAM{DEFAULT_CREDENTIALS_FOUND}"
        })
    }

    return json({ success: false, message: "Incorrect Username or Password!" }, { status: 400 });
}