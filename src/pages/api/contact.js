import { Resend } from 'resend';

export const prerender = false;

const HTML_ENTITIES = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;',
};

function jsonResponse(status, body) {
	return Response.json(body, { status });
}

function contactResponse(request, status, body, destination) {
	if (request.headers.get('accept')?.toLowerCase().includes('text/html')) {
		return Response.redirect(new URL(destination, request.url), 303);
	}

	return jsonResponse(status, body);
}

function isRecord(value) {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getStringField(value) {
	return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value) {
	return value.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

export async function POST({ request }) {
	const contentType =
		request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() ?? '';
	let payload;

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

	const resendApiKey = process.env.RESEND_API_KEY?.trim();
	const contactEmail = process.env.CONTACT_TO_EMAIL?.trim();
	const resendFromEmail = process.env.RESEND_FROM_EMAIL?.trim();

	if (!resendApiKey || !contactEmail) {
		const missingConfiguration = [
			!resendApiKey && 'RESEND_API_KEY',
			!contactEmail && 'CONTACT_TO_EMAIL',
		].filter(Boolean);

		console.error(
			`Contact form configuration is missing from this runtime: ${missingConfiguration.join(', ')}.`,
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
	const safeEmail = escapeHtml(email);
	const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, '<br>');
	const subjectName = name.replace(/[\r\n]+/g, ' ');
	const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#f3ecdf;color:#35251d;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f3ecdf" style="width:100%;background-color:#f3ecdf;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" bgcolor="#fffdf8" style="width:100%;max-width:600px;background-color:#fffdf8;border:1px solid #e3d6c1;border-radius:16px;overflow:hidden;">
            <tr>
              <td height="5" bgcolor="#d7a244" style="height:5px;background-color:#d7a244;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td bgcolor="#35251d" style="padding:30px 36px;background-color:#35251d;">
                <p style="margin:0 0 9px;color:#e3b457;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Ilocos Norte · Visitor Guide</p>
                <h1 style="margin:0;color:#fffdf8;font-size:27px;font-weight:600;line-height:1.3;">A new message from your website</h1>
                <p style="margin:9px 0 0;color:#d8c8aa;font-size:14px;line-height:1.6;">A visitor has sent an inquiry about Laoag and Paoay.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 36px;">
                <p style="margin:0 0 22px;color:#66584b;font-size:15px;line-height:1.7;">You’ve received a new note from <strong style="color:#35251d;">${safeName}</strong>.</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                  <tr>
                    <td width="100" style="padding:13px 0;border-bottom:1px solid #e8dfd1;color:#827464;font-size:11px;font-weight:bold;letter-spacing:1px;">NAME</td>
                    <td style="padding:13px 0;border-bottom:1px solid #e8dfd1;color:#35251d;font-size:14px;font-weight:bold;">${safeName}</td>
                  </tr>
                  <tr>
                    <td width="100" style="padding:13px 0;border-bottom:1px solid #e8dfd1;color:#827464;font-size:11px;font-weight:bold;letter-spacing:1px;">EMAIL</td>
                    <td style="padding:13px 0;border-bottom:1px solid #e8dfd1;color:#8c5136;font-size:14px;word-break:break-word;">${safeEmail}</td>
                  </tr>
                </table>
                <h2 style="margin:26px 0 10px;color:#35251d;font-size:15px;font-weight:bold;">Their message</h2>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td bgcolor="#f7f2e8" style="padding:18px;background-color:#f7f2e8;border-left:3px solid #d7a244;border-radius:4px;color:#4b3b2e;font-size:14px;line-height:1.8;overflow-wrap:anywhere;">${safeMessage}</td>
                  </tr>
                </table>
                <p style="margin:24px 0 0;color:#66584b;font-size:13px;line-height:1.7;">You can reply directly to this email to get back to ${safeName}.</p>
              </td>
            </tr>
            <tr>
              <td bgcolor="#f7f2e8" style="padding:19px 36px;border-top:1px solid #e8dfd1;background-color:#f7f2e8;">
                <p style="margin:0;color:#827464;font-size:11px;line-height:1.6;">Sent from the Ilocos Norte Heritage Guide contact form.<br />Stone, sand, and stories from the north.</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;color:#827464;font-size:11px;line-height:1.5;">Laoag &amp; Paoay · Ilocos Norte, Philippines</p>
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
