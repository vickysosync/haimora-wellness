export type EnquiryInput = { name: string; email: string; phone: string; subject: string; message: string };

export function validateEnquiry(f: EnquiryInput) {
  const e: Partial<Record<keyof EnquiryInput, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!/^[+\d][\d\s-]{6,15}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (f.subject.trim().length < 3) e.subject = "Please add a subject.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}
