"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logAction } from "@/lib/services/audit";
import { categories } from "../../prisma/data/categories";
import { menuItems } from "../../prisma/data/menu-items";
import { tables } from "../../prisma/data/tables";

type ResetResult =
  | { success: true; message: string }
  | { success: false; error: string };

const PRIMARY_ADMIN_EMAIL = "admin@lumiere.com";

export async function resetDemoData(): Promise<ResetResult> {
  const session = await auth();

  if (
    !session?.user ||
    session.user.role !== "ADMIN" ||
    session.user.email?.toLowerCase() !== PRIMARY_ADMIN_EMAIL
  ) {
    return {
      success: false,
      error: "Unauthorized: only the primary admin can reset demo data.",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      // Delete in FK-safe order:
      // order_items → orders → reservations → menu_items → categories/tables
      await tx.auditLog.deleteMany();
      await tx.announcement.deleteMany();
      await tx.systemRule.deleteMany();
      await tx.orderItem.deleteMany();
      await tx.order.deleteMany();
      await tx.reservation.deleteMany();
      await tx.review.deleteMany();
      await tx.menuItem.deleteMany();
      await tx.category.deleteMany();
      await tx.table.deleteMany();

      // Re-seed baseline categories
      for (const category of categories) {
        await tx.category.create({ data: category });
      }

      // Re-seed baseline menu items linked by category slug
      for (const item of menuItems) {
        const { categorySlug, ...itemData } = item;
        const category = await tx.category.findUnique({
          where: { slug: categorySlug },
        });
        if (!category) {
          throw new Error(
            `Category "${categorySlug}" missing during demo reset`
          );
        }
        await tx.menuItem.create({
          data: { ...itemData, categoryId: category.id },
        });
      }

      // Re-seed baseline tables
      for (const table of tables) {
        await tx.table.create({ data: table });
      }
    }, { timeout: 15000 });

    // Log the reset (audit_logs was just cleared, so this is the first entry)
    await logAction({
      userId: session.user.id,
      userName: session.user.name || "Primary Admin",
      action: "UPDATE",
      entity: "Setting",
      entityId: "demo-reset",
      entityName: "Demo Data Reset",
      severity: "critical",
      changes: {
        before: { demoData: "previous state" },
        after: { demoData: "reset to baseline" },
      },
    });

    revalidatePath("/admin/audit-log");
    revalidatePath("/admin/announcements");
    revalidatePath("/admin/orders");
    revalidatePath("/admin/kitchen");
    revalidatePath("/admin/reservations");
    revalidatePath("/admin/menu");
    revalidatePath("/admin/categories");
    revalidatePath("/admin/tables");
    revalidatePath("/admin/reviews");
    revalidatePath("/admin");
    revalidatePath("/", "layout");

    return { success: true, message: "Demo data reset successfully." };
  } catch (error) {
    console.error("[resetDemoData]", error);
    return { success: false, error: "Failed to reset demo data." };
  }
}