export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

interface FormspreeErrorItem {
  message?: string;
}

interface FormspreeResponsePayload {
  ok?: boolean;
  error?: string;
  errors?: FormspreeErrorItem[];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (message.length < 15) {
    errors.message = 'Please write a message of at least 15 characters.';
  }

  return errors;
}

export function resolveFormspreeEndpoint(
  rawEndpoint: string | undefined,
): string | null {
  const trimmed = rawEndpoint?.trim();
  if (!trimmed) {
    return null;
  }

  const lower = trimmed.toLowerCase();
  if (
    lower.includes('your_form_id') ||
    lower.includes('your-form-id') ||
    lower.includes('example.com')
  ) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const isLocalhost =
      parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (parsed.protocol === 'https:' || (isLocalhost && parsed.protocol === 'http:')) {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

export async function submitToFormspree(
  endpoint: string,
  values: ContactFormValues,
  honeypot: string,
): Promise<void> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      _subject: `Portfolio Contact: ${values.subject.trim()}`,
      _replyto: values.email.trim(),
      _gotcha: honeypot,
    }),
  });

  if (!response.ok) {
    let payload: FormspreeResponsePayload | null = null;
    try {
      payload = (await response.json()) as FormspreeResponsePayload;
    } catch {
      // Response body was not valid JSON; fall back to HTTP status text
    }

    const detailedError =
      payload?.errors
        ?.map((item) => item.message)
        .filter((msg): msg is string => Boolean(msg))
        .join(' ') ||
      payload?.error ||
      `Submission failed with status ${response.status}.`;
    throw new Error(detailedError);
  }
}
