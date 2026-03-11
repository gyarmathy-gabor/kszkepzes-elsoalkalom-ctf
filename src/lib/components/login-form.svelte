<script>
	import { Button } from "$lib/components/ui/button/index.js";
	import * as Card from "$lib/components/ui/card/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import {
		FieldGroup,
		Field,
		FieldLabel,
		FieldDescription,
	} from "$lib/components/ui/field/index.js";
	import {toast} from "svelte-sonner";

	const id = $props.id();

	let username = $state('');
	let password = $state('');
	let loading = $state(false);

	async function handleSubmit(e) {
		e.preventDefault();
		loading = true;

		const response = await fetch('/challenges/telekom/api', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ username, password })
		});

		const data = await response.json();

		if (data.success) {
			toast.success(data.message + data.flag);
		} else {
			toast.error(data.message);
		}

		loading = false;
	}
</script>

<Card.Root class="mx-auto w-full max-w-sm">
	<Card.Header>
		<img src="/kemp.png" alt="Kemp LoadMaster" class="mx-auto w-32" />
		<Card.Description class="text-center">Kemp LoadMaster VLM-7.2.53</Card.Description>
	</Card.Header>
	<Card.Content>
		<form onsubmit={handleSubmit}>
			<FieldGroup>
				<Field>
					<FieldLabel for="email-{id}">Username</FieldLabel>
					<Input id="email-{id}" type="text" bind:value={username} required />
				</Field>
				<Field>
					<div class="flex items-center">
						<FieldLabel for="password-{id}">Password</FieldLabel>

					</div>
					<Input id="password-{id}" type="password" bind:value={password} required />
				</Field>
				<Field>
					<Button type="submit" class="w-full" disabled={loading}>Login</Button>

				</Field>
			</FieldGroup>
		</form>
	</Card.Content>
</Card.Root>