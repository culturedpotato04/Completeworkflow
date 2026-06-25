export async function readPayload(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function cleanPhoneList(value: unknown) {
  if (Array.isArray(value)) {
    return value.map(String).map((phone) => phone.trim()).filter(Boolean);
  }

  return String(value || "")
    .split(",")
    .map((phone) => phone.trim())
    .filter(Boolean);
}

export function json(data: Record<string, unknown>, status = 200) {
  return Response.json(data, { status });
}
