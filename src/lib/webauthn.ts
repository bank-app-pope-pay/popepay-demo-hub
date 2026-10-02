export function supportsBiometrics() {
  return typeof window !== 'undefined' && typeof window.PublicKeyCredential !== 'undefined' && typeof navigator.credentials?.create === 'function';
}

function toBase64Url(bytes: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

export async function registerBiometric(userId: string, userName: string) {
  if (!supportsBiometrics()) throw new Error('This device does not support biometric sign-in');
  const challenge = crypto.getRandomValues(new Uint8Array(32));
  const credential = await navigator.credentials.create({ publicKey: {
    challenge,
    rp: { name: 'PopePay', id: window.location.hostname },
    user: { id: new TextEncoder().encode(userId), name: userName, displayName: userName },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
    authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'preferred', userVerification: 'required' },
    timeout: 60_000,
  } });
  if (!(credential instanceof PublicKeyCredential)) throw new Error('Biometric setup was cancelled');
  return { credentialId: toBase64Url(credential.rawId), publicKey: toBase64Url(credential.response instanceof AuthenticatorAttestationResponse ? credential.response.attestationObject : new ArrayBuffer(0)) };
}

export async function requestBiometric(credentialId: string) {
  if (!supportsBiometrics()) throw new Error('This device does not support biometric sign-in');
  const rawId = Uint8Array.from(atob(credentialId.replaceAll('-', '+').replaceAll('_', '/')), (char) => char.charCodeAt(0));
  const assertion = await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials: [{ type: 'public-key', id: rawId }], userVerification: 'required', timeout: 60_000 } });
  return assertion instanceof PublicKeyCredential;
}
