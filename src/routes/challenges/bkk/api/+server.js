import { json } from '@sveltejs/kit';

export async function POST({ request }) {
    const data = await request.json();
    const { id, price, userJWT } = data;

    if(!userJWT){
        return json({ success: false, message: "Érvénytelen Felhasználó!" }, { status: 400 });
    }

    if (price > 0 && price <= 50 && id ===2) {
        return json({
            success: true,
            message: "Sikeres fizetés! Köszönjük a vásárlást.",
            flag: "SECURITEAM{BKK_ORSZAGBERLET_OLCSON}"
        });
    }

    if (price > 50) {
        return json({
            success: true,
            message: `Sikeres fizetés: ${price} Ft levonva.`
        });
    }

    if (price <= 0) {
        return json({
            success: false,
            message: `Na azért ennyire hülye még a bkk sem;)`
        })
    }

    if(id > 3 || id < 1){
        return json({ success: false, message: "Érvénytelen termék!" }, { status: 400 });
    }

    return json({ success: false, message: "Érvénytelen összeg!" }, { status: 400 });
}