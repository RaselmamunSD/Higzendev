export const CONTACT_EMAIL = 'contact@higzendev.com';

const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export interface SubmitFormOptions {
  subject: string;
  formSource: string;
  fields: Record<string, string | number | boolean | string[] | undefined | null>;
  replyTo?: string;
  attachment?: File | null;
}

/**
 * Submits any frontend form payload directly to contact@higzendev.com via FormSubmit AJAX.
 * Automatically switches between JSON and multipart FormData when a file attachment is included.
 */
export async function submitFormToEmail({
  subject,
  formSource,
  fields,
  replyTo,
  attachment,
}: SubmitFormOptions): Promise<void> {
  const normalizedFields: Record<string, string> = {
    formSource,
    submittedAt: new Date().toISOString(),
  };

  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null || value === '') continue;
    normalizedFields[key] = Array.isArray(value) ? value.join(', ') : String(value);
  }

  let response: Response;

  if (attachment) {
    const body = new FormData();
    body.append('_subject', subject);
    body.append('_template', 'table');
    body.append('_captcha', 'false');
    if (replyTo) {
      body.append('_replyto', replyTo);
    }
    for (const [key, value] of Object.entries(normalizedFields)) {
      body.append(key, value);
    }
    body.append('attachment', attachment, attachment.name);

    response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body,
    });
  } else {
    const payload: Record<string, string> = {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(replyTo ? { _replyto: replyTo } : {}),
      ...normalizedFields,
    };

    response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  }

  const result = await response.json().catch(() => null);

  const isSuccess =
    response.ok &&
    (result?.success === true || result?.success === 'true');

  if (!isSuccess) {
    const message =
      (result && typeof result.message === 'string' && result.message) ||
      `Unable to submit your request right now. Please email ${CONTACT_EMAIL} directly.`;
    throw new Error(message);
  }
}
