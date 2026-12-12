import { Resend } from 'resend';
import type { APIRoute } from 'astro';
import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';

export const prerender = false;

const redirect = (path: string) =>
	new Response(null, {
		status: 303,
		headers: { Location: path },
	});

const errorRedirect = () => redirect('/error');

const getTextField = (formData: FormData, name: string) => {
	const value = formData.get(name);
	return typeof value === 'string' ? value.trim() : '';
};

export const POST: APIRoute = async ({ request }) => {
	let formData: FormData;

	try {
		formData = await request.formData();
	} catch {
		console.error('Contact form request did not contain valid form data.');
		return errorRedirect();
	}

	if (getTextField(formData, 'website')) {
		return redirect('/thanks');
	}

	const name = getTextField(formData, 'name');
	const email = getTextField(formData, 'email');
	const message = getTextField(formData, 'message');

	if (
		!name ||
		name.length > 100 ||
		!email ||
		email.length > 254 ||
		!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
		!message ||
		message.length > 2000
	) {
		return errorRedirect();
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		console.error('Contact form is unavailable: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured.');
		return errorRedirect();
	}

	const resend = new Resend(RESEND_API_KEY);

	try {
		const { error } = await resend.emails.send({
			from: 'Ilocos Norte Visitor Guide <onboarding@resend.dev>',
			to: [CONTACT_TO_EMAIL],
			replyTo: email,
			subject: 'New message from the Ilocos Norte visitor guide',
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});

		if (error) {
			console.error('Resend rejected a visitor inquiry:', error.message);
			return errorRedirect();
		}
	} catch (error) {
		console.error(
			'Resend request failed while sending a visitor inquiry:',
			error instanceof Error ? error.message : 'Unknown error',
		);
		return errorRedirect();
	}

	return redirect('/thanks');
};
