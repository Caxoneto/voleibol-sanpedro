import { cookies } from 'next/headers';
import { verifyAdminSessionToken } from '@/lib/rate-limiter';
import { getIntranetSession } from '@/lib/intranet/auth';
import { PUBLIC_FORCE_COOLDOWN_MS } from '@/lib/favb-scraper';

export interface ForceSyncAccessResolution {
  force: boolean;
  isPrivileged: boolean;
  cooldownMs: number;
}

/**
 * Resuelve si una petición de sincronización manual (`?force=true`) pertenece a
 * un usuario privilegiado (admin/staff con cooldown corto de 3s) o a un visitante
 * público (cooldown compartido de 15s en Neon/memoria).
 */
export async function resolveForceSyncAccess(
  requestedForce: boolean
): Promise<ForceSyncAccessResolution> {
  if (!requestedForce) {
    return {
      force: false,
      isPrivileged: false,
      cooldownMs: PUBLIC_FORCE_COOLDOWN_MS,
    };
  }

  let isPrivileged = false;
  const adminToken = cookies().get('cdv_admin_session')?.value;
  if (adminToken) {
    try {
      isPrivileged = await verifyAdminSessionToken(adminToken);
    } catch {
      isPrivileged = false;
    }
  }

  if (!isPrivileged) {
    try {
      const ctx = await getIntranetSession();
      isPrivileged = Boolean(ctx && (ctx.isPresident || ctx.isStaff));
    } catch {
      isPrivileged = false;
    }
  }

  return {
    force: true,
    isPrivileged,
    cooldownMs: isPrivileged ? 3000 : PUBLIC_FORCE_COOLDOWN_MS,
  };
}
