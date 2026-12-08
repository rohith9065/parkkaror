// Dev-only OTP: the code is generated in the browser and shown in an alert.
// Replace with a real SMS provider before going to production.

let pendingCode = null;

function formatPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '').slice(-10);
  return digits ? `+91${digits}` : '';
}

export async function sendPhoneOtp(phone, metadata = {}) {
  const formattedPhone = formatPhone(phone);
  if (!formattedPhone) {
    throw new Error('Please enter a valid 10-digit phone number.');
  }

  pendingCode = Math.floor(100000 + Math.random() * 900000).toString();
  alert(`Verification code for ${formattedPhone}: ${pendingCode}\n\n(Development mode - no SMS is sent.)`);

  return { phone: formattedPhone, metadata };
}

export async function verifyPhoneOtp(phone, token) {
  if (!formatPhone(phone)) {
    throw new Error('Please enter a valid phone number.');
  }

  const code = String(token || '').trim();
  if (code.length < 6) {
    throw new Error('Please enter a valid 6-digit verification code.');
  }
  if (!pendingCode) {
    throw new Error('No verification code requested. Please request a new code.');
  }
  if (code !== pendingCode) {
    throw new Error('Invalid verification code.');
  }

  pendingCode = null;
  return { success: true };
}
