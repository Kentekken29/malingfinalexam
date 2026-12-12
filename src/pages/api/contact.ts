import { Resend } from 'resend';
import type { APIRoute } from 'astro';

export const prerender = false;

type ContactResponseBody = {
	success: boolean;
	message: string;
};

type ContactDestination =
	| '/thanks'
	| '/error?reason=invalid'
	| '/error?reason=configuration'
	| '/error?reason=sender'
	| '/error?reason=delivery';

const HTML_ENTITIES: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;',
};

function jsonResponse(status: number, body: ContactResponseBody) {
	return Response.json(body, { status });
}

function contactResponse(
	request: Request,
	status: number,
	body: ContactResponseBody,
	destination: ContactDestination,
) {
	if (request.headers.get('accept')?.toLowerCase().includes('text/html')) {
		return Response.redirect(new URL(destination, request.url), 303);
	}

	return jsonResponse(status, body);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getStringField(value: unknown) {
	return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string) {
	return value.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

export const POST: APIRoute = async ({ request }) => {
	const contentType =
		request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() ?? '';
	let payload: unknown;

	if (contentType === 'application/json') {
		try {
			payload = await request.json();
		} catch {
			return contactResponse(
				request,
				400,
				{ success: false, message: 'Please submit valid contact details.' },
				'/error?reason=invalid',
			);
		}
	} else if (
		contentType === 'application/x-www-form-urlencoded' ||
		contentType === 'multipart/form-data'
	) {
		try {
			const formData = await request.formData();
			payload = {
				name: formData.get('name'),
				email: formData.get('email'),
				message: formData.get('message'),
				website: formData.get('website'),
			};
		} catch {
			return contactResponse(
				request,
				400,
				{ success: false, message: 'Please submit valid contact details.' },
				'/error?reason=invalid',
			);
		}
	} else {
		return contactResponse(
			request,
			415,
			{ success: false, message: 'This form format is not supported.' },
			'/error?reason=invalid',
		);
	}

	if (!isRecord(payload)) {
		return contactResponse(
			request,
			400,
			{ success: false, message: 'Please submit valid contact details.' },
			'/error?reason=invalid',
		);
	}

	const name = getStringField(payload.name);
	const email = getStringField(payload.email);
	const message = getStringField(payload.message);
	const website = getStringField(payload.website);

	if (website) {
		return contactResponse(
			request,
			200,
			{ success: true, message: 'Thanks for reaching out.' },
			'/thanks',
		);
	}

	if (
		!name ||
		name.length > 100 ||
		!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
		email.length > 254 ||
		!message ||
		message.length > 2000
	) {
		return contactResponse(
			request,
			400,
			{ success: false, message: 'Please enter a valid name, email, and message.' },
			'/error?reason=invalid',
		);
	}

	const resendApiKey = process.env.RESEND_API_KEY;
	const contactEmail = process.env.CONTACT_TO_EMAIL;
	const resendFromEmail = process.env.RESEND_FROM_EMAIL;

	if (!resendApiKey || !contactEmail) {
		console.error(
			'Contact form configuration is missing RESEND_API_KEY or CONTACT_TO_EMAIL.',
		);
		return contactResponse(
			request,
			503,
			{
				success: false, message: 'The contact form is not configured yet.',
			},
			'/error?reason=configuration',
		);
	}

	const safeName = escapeHtml(name);
	const safeUpperName = escapeHtml(name.toUpperCase());
	const safeEmail = escapeHtml(email);
	const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, '<br>');
	const subjectName = name.replace(/[\r\n]+/g, ' ');
	const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background-color:#241a15;color:#f2e7d2;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#2f231c;border:1px solid #66503e;border-radius:20px;">
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 12px;color:#d77a56;font-size:12px;font-weight:bold;letter-spacing:2px;">${safeUpperName} / ILOCOS NORTE VISITOR GUIDE</p>
                <h1 style="margin:0 0 28px;color:#f2e7d2;font-size:26px;line-height:1.3;">New visitor message</h1>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="padding:0 0 16px;color:#c4b39b;font-size:14px;">Name</td>
                    <td align="right" style="padding:0 0 16px;color:#f2e7d2;font-size:14px;font-weight:bold;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 20px;color:#c4b39b;font-size:14px;">Email</td>
                    <td align="right" style="padding:0 0 20px;color:#e3b457;font-size:14px;">${safeEmail}</td>
                  </tr>
                </table>
                <p style="margin:0 0 10px;color:#c4b39b;font-size:14px;font-weight:bold;">Message</p>
                <div style="padding:16px;background-color:#241a15;border:1px solid #66503e;border-radius:12px;color:#f2e7d2;font-size:15px;line-height:1.6;overflow-wrap:anywhere;">${safeMessage}</div>
                <p style="margin:24px 0 0;color:#e3b457;font-size:14px;font-weight:bold;">Reply directly to this email to contact ${safeName}.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

	try {
		const resend = new Resend(resendApiKey);
		const { error } = await resend.emails.send({
			from: resendFromEmail || 'Ilocos Norte Visitor Guide <onboarding@resend.dev>',
			to: contactEmail,
			replyTo: email,
			subject: `New visitor message from ${subjectName}`,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
			html,
		});

		if (error) {
			console.error('Resend rejected a contact form submission:', error.message);
			return contactResponse(
				request,
				502,
				{
					success: false,
					message: 'Resend rejected the email. Check your sender address and recipient configuration.',
				},
				'/error?reason=sender',
			);
		}
	} catch (error) {
		console.error(
			'Resend failed to send a contact form submission:',
			error instanceof Error ? error.message : 'Unknown error',
		);
		return contactResponse(
			request,
			502,
			{ success: false, message: 'Could not connect to Resend. Check your API key and server connection.' },
			'/error?reason=delivery',
		);
	}

	return contactResponse(
		request,
		200,
		{ success: true, message: 'Thanks! Your message was sent successfully.' },
		'/thanks',
	);
};
