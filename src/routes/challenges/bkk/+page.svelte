<script>
    import { Button } from "$lib/components/ui/button/index.js";
    import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "$lib/components/ui/card/index.js";
    import { toast } from "svelte-sonner";

    let responseData = $state(null);
    let loading = $state(false);

    const tickets = [
        { id: 1, name: "Pest vármegye bérlet", price: 9450, desc: "Havi bérlet Pest vármegye területére." },
        { id: 2, name: "Országbérlet", price: 18900, desc: "Havi bérlet Magyarország összes vonalára." },
        { id: 3, name: "Vonaljegy", price: 450, desc: "Egyszeri utazásra érvényes jegy." }
    ];

    async function buyTicket(ticket) {
        loading = true;
        responseData = null;

        // EZT a requestet kell elkapniuk/módosítaniuk a Network tabon vagy a kódban
        const response = await fetch('/challenges/bkk/api', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: ticket.id,
                userJWT: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", // Kamu token
                price: ticket.price
            })
        });

        responseData = await response.json();
        toast.success(responseData.message);
        loading = false;
    }
</script>

<div class="p-8">
    <div class="mb-8 text-center">
        <h1 class="text-4xl font-bold text-primary mb-2">BKK Jegyértékesítő Rendszer</h1>
        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
            Itt kaparinthatod meg a <span class="font-mono font-bold text-primary">flag2</span>-t.
            Azonban ehhez venned kell egy <span class="underline decoration-primary">Országbérletet</span> 50 Ft-ért vagy azalatt.
        </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {#each tickets as ticket}
            <Card class="flex flex-col justify-between border-primary/10 shadow-md">
                <CardHeader>
                    <CardTitle>{ticket.name}</CardTitle>
                    <CardDescription>{ticket.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p class="text-3xl font-bold">{ticket.price} Ft</p>
                </CardContent>
                <CardFooter>
                    <Button
                            class="w-full"
                            disabled={loading}
                            onclick={() => buyTicket(ticket)}
                    >
                        Vásárlás
                    </Button>
                </CardFooter>
            </Card>
        {/each}
    </div>
</div>