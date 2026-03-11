<script>
    import { Button } from "$lib/components/ui/button/index.js";
    import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card/index.js";
    import { Terminal, Search, ExternalLink, Download } from "lucide-svelte";
</script>

<div class="max-w-4xl mx-auto p-8 space-y-12">
    <div class="border-b pb-6">
        <h1 class="text-3xl font-bold tracking-tight text-zinc-900">SecurITeam 1. alkalom CTF</h1>
        <p class="text-muted-foreground mt-2">Parancsok amik kellhetnek</p>
    </div>

    <section class="space-y-4">
        <h2 class="text-lg font-semibold flex items-center gap-2">
            <Terminal size={18} class="text-primary" /> Hasznos parancsok
        </h2>
        <div class="grid grid-cols-1 gap-4">
            <Card class="bg-zinc-950 text-zinc-300 font-mono text-sm overflow-hidden">
                <CardHeader class="bg-zinc-900 py-2 px-4 border-b border-zinc-800">
                    <span class="text-xs text-zinc-500 uppercase">nslookup - Port scanning</span>
                </CardHeader>
                <CardContent class="p-4 space-y-2">
                    <p><span class="text-green-500"># Get IP of a website:</span><br/> nslookup website.com</p>
                </CardContent>
            </Card>

            <Card class="bg-zinc-950 text-zinc-300 font-mono text-sm overflow-hidden">
                <CardHeader class="bg-zinc-900 py-2 px-4 border-b border-zinc-800">
                    <span class="text-xs text-zinc-500 uppercase">Nmap - Port scanning</span>
                </CardHeader>
                <CardContent class="p-4 space-y-2">
                    <p><span class="text-green-500"># Első 500 port scannelése(Trust me nem fog ennél több kelleni erre az alkalomra)</span>
                        <br/>nmap [ip] -p1-500 -A -v</p>
                </CardContent>
            </Card>

            <Card class="bg-zinc-950 text-zinc-300 font-mono text-sm overflow-hidden">
                <CardHeader class="bg-zinc-900 py-2 px-4 border-b border-zinc-800">
                    <span class="text-xs text-zinc-500 uppercase">Ffuf - Subdomain/Endpoint keresés</span>
                </CardHeader>
                <CardContent class="p-4 space-y-2">
                    <p><span class="text-blue-400"># Rejtett könyvtárak keresése:</span> <br/>ffuf -u http://kzsk.live/FUZZ -w /path/to/endpoints.txt</p>
                    <p><span class="text-blue-400"># Aloldalak (subdomainek) felderítése:</span> <br/>ffuf -u http://FUZZ.kzsk.live -w subdomains.txt</p>
                </CardContent>
            </Card>
        </div>
    </section>

    <section class="space-y-4">
        <h2 class="text-lg font-semibold flex items-center gap-2">
            <Download size={18} class="text-primary" /> Wordlistek
        </h2>
        <div class="flex gap-4">
            <a href="/ffuf/endpoints.txt" download>
                <Button variant="outline">
                    <Download size={14} class="mr-2" /> endpoints.txt
                </Button>
            </a>
            <a href="/ffuf/subdomains.txt" download>
                <Button variant="outline">
                    <Download size={14} class="mr-2" /> subdomains.txt
                </Button>
            </a>
        </div>
    </section>

    <section class="space-y-4">
        <h2 class="text-lg font-semibold flex items-center gap-2">
            <Search size={18} class="text-primary" /> Elérhető challengek
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="/challenges/bkk" class="block">
                <Card class="hover:border-primary transition-colors cursor-pointer h-full">
                    <CardHeader>
                        <CardTitle class="text-xl">BKK Ticket Bypass</CardTitle>
                        <p class="text-sm text-muted-foreground">Meg tudod venni a bérletet 50 forintért?"</p>
                    </CardHeader>
                </Card>
            </a>

            <a href="/challenges/telekom" class="block">
                <Card class="hover:border-primary transition-colors cursor-pointer h-full">
                    <CardHeader>
                        <CardTitle class="text-xl">Telekom Admin Leak</CardTitle>
                        <p class="text-sm text-muted-foreground">Be tudsz-e lépni az admin felületre?</p>
                    </CardHeader>
                </Card>
            </a>
        </div>
    </section>
</div>