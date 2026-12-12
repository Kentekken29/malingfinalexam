import { Resend } from 'resend';
import type { APIRoute } from 'astro';
import { CONTACT_TO_EMAIL, RESEND_API_KEY, RESEND_FROM_EMAIL } from 'astro:env/server';

export const prerender = false;

const redirect = (path: string) =>
	new Response(null, {
		status: 303,
		headers: { Location: path },
	});

const errorRedirect = (reason: string) => redirect(`/error?reason=${reason}`);

const getTextField = (formData: FormData, name: string) => {
	const value = formData.get(name);
	return typeof value === 'string' ? value.trim() : '';
};

export const POST: APIRoute = async ({ request }) => {
	let formData: FormData;

	try {
		formData = await request.formData();
	} catch {
		return errorRedirect('invalid');
	}

	if (getTextField(formData, 'company')) {
		return errorRedirect('spam');
	}

	const name = getTextField(formData, 'name');
	const email = getTextField(formData, 'email');
	const subject = getTextField(formData, 'subject').replace(/[\r\n]+/g, ' ');
	const message = getTextField(formData, 'message');

	if (
		!name ||
		name.length > 100 ||
		!email ||
		email.length > 254 ||
		!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
		!subject ||
		subject.length > 150 ||
		!message ||
		message.length > 5000
	) {
		return errorRedirect('invalid');
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !RESEND_FROM_EMAIL) {
		console.error('Contact form is unavailable: Resend environment variables are not configured.');
		return errorRedirect('configuration');
	}

	const resend = new Resend(RESEND_API_KEY);

	try {
		const { error } = await resend.emails.send({
			from: RESEND_FROM_EMAIL,
			to: [CONTACT_TO_EMAIL],
			replyTo: email,
			subject,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});

		if (error) {
			console.error('Resend rejected a visitor inquiry.');
			return errorRedirect('delivery');
		}
	} catch {
		console.error('Resend request failed while sending a visitor inquiry.');
		return errorRedirect('delivery');
	}

	return redirect('/thanks');
};
