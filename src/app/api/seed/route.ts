import { seedAuthData } from "@/lib/seed";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-response";

// Seeding creates admin and staff accounts with passwords that are in the source code, and this
// route has no login check, so it only exists outside production. Use scripts/create-admin.js there.
async function handleSeed() {
  if (process.env.NODE_ENV === "production") {
    return apiError("Not found", 404);
  }

  try {
    const result = await seedAuthData();
    return apiSuccess(result, "Auth seed completed successfully");
  } catch (err) {
    return handleApiError(err);
  }
}

export async function GET() {
  return handleSeed();
}

export async function POST() {
  return handleSeed();
}
