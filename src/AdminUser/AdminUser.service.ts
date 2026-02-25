import { eq, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { AdminUsersTable } from "../Drizzle/schema";

/* =====================================================
   CREATE ADMIN (SuperAdmin Only - logic handled in controller)
===================================================== */
export const createAdminService = async (admin: any) => {
  await db.insert(AdminUsersTable).values(admin);
  return "Admin created successfully";
};

/* =====================================================
   GET ADMIN BY EMAIL
===================================================== */
export const getAdminByEmailService = async (email: string) => {
  return await db.query.AdminUsersTable.findFirst({
    where: sql`${AdminUsersTable.email} = ${email}`,
  });
};

/* =====================================================
   ADMIN LOGIN SERVICE
===================================================== */
export const adminLoginService = async (email: string) => {
  const adminExist = await db.query.AdminUsersTable.findFirst({
    columns: {
      adminID: true,
      fullName: true,
      email: true,
      password: true,
      role: true,
      isActive: true,
      lastLogin: true,
    },
    where: sql`${AdminUsersTable.email} = ${email}`,
  });

  if (!adminExist) {
    throw new Error("Admin not found");
  }

  if (!adminExist.isActive) {
    throw new Error("Admin account is disabled");
  }

  return adminExist;
};

/* =====================================================
   UPDATE LAST LOGIN
===================================================== */
export const updateLastLoginService = async (adminID: number) => {
  await db
    .update(AdminUsersTable)
    .set({ lastLogin: new Date() })
    .where(eq(AdminUsersTable.adminID, adminID));
};

/* =====================================================
   GET ALL ADMINS
===================================================== */
export const getAdminsService = async () => {
  return await db.query.AdminUsersTable.findMany();
};

/* =====================================================
   GET ADMIN BY ID
===================================================== */
export const getAdminByIdService = async (id: number) => {
  return await db.query.AdminUsersTable.findFirst({
    where: eq(AdminUsersTable.adminID, id),
  });
};

/* =====================================================
   UPDATE ADMIN
   (Role change protection handled in controller)
===================================================== */
export const updateAdminService = async (
  id: number,
  updates: Partial<any>
) => {
  const allowedUpdates = { ...updates };

  await db
    .update(AdminUsersTable)
    .set(allowedUpdates)
    .where(eq(AdminUsersTable.adminID, id));

  return "Admin updated successfully";
};

/* =====================================================
   DELETE ADMIN
   (Prevent deleting last superadmin in controller)
===================================================== */
export const deleteAdminService = async (id: number) => {
  await db
    .delete(AdminUsersTable)
    .where(eq(AdminUsersTable.adminID, id));

  return "Admin deleted successfully";
};

/* =====================================================
   COUNT SUPER ADMINS
   Used to prevent deleting the last superadmin
===================================================== */
export const countSuperAdminsService = async () => {
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(AdminUsersTable)
    .where(sql`${AdminUsersTable.role} = 'superadmin'`);

  return Number(result[0]?.count || 0);
};