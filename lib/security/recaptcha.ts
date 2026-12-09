/**
 * Google reCAPTCHA v2 ("I'm not a robot" checkbox), checked on the server.
 *
 * Needs two env vars (Vercel + .env.local):
 *   NEXT_PUBLIC_RECAPTCHA_SITE_KEY  – shown in the browser
 *   RECAPTCHA_SECRET_KEY            – server only
 * While RECAPTCHA_SECRET_KEY is not set, the check is skipped so bookings keep working.
 */

const VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";

export function isRecaptchaEnabled(): boolean {
    return Boolean(process.env.RECAPTCHA_SECRET_KEY);
}

export async function verifyRecaptcha(
    token: unknown,
    remoteIp?: string
): Promise<boolean> {
    const secret = process.env.RECAPTCHA_SECRET_KEY;
    if (!secret) return true;
    if (typeof token !== "string" || !token.trim() || token.length > 4000) {
        return false;
    }

    const params = new URLSearchParams({ secret, response: token });
    if (remoteIp && remoteIp !== "unknown") params.set("remoteip", remoteIp);

    try {
        const response = await fetch(VERIFY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: params.toString(),
            cache: "no-store",
        });
        if (!response.ok) return false;
        const data = (await response.json()) as { success?: boolean };
        return data.success === true;
    } catch {
        return false;
    }
}
