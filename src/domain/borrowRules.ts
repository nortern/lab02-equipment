// กฎของระบบยืม-คืน (CP2–CP4)
// ไฟล์นี้ไม่ใช้ document หรือ DOM จึงเทสได้ด้วย npm test
//
// ทุกฟังก์ชันรับ readonly Equipment[] และไม่แก้ array หรือ object ที่รับเข้ามา
import type { Equipment } from "../types";

/** ยืมพร้อมกันได้ไม่เกินกี่ชิ้นต่อคน */
export const MAX_BORROW = 3;

function countHeld(items: readonly Equipment[], userId: string): number {
  return items.filter(
    (item) => item.status === "borrowed" && item.borrowedBy === userId,
  ).length;
}

/** คืนเฉพาะอุปกรณ์ที่ status เป็น available */
export function listAvailable(items: readonly Equipment[]): Equipment[] {
  return items.filter((item) => item.status === "available");
}

/** อนุญาตให้ยืมเมื่อรายการมีอยู่ ว่าง และผู้ยืมถือไม่เกิน MAX_BORROW ชิ้น */
export function canBorrow(items: readonly Equipment[], id: number, userId: string): boolean {
  const item = items.find((candidate) => candidate.id === id);
  if (item === undefined) return false;
  if (item.status !== "available") return false;
  return countHeld(items, userId) < MAX_BORROW;
}

/** ยืมอุปกรณ์ด้วยการคืน array ชุดใหม่ */
export function borrowItem(items: readonly Equipment[], id: number, userId: string): Equipment[] {
  const item = items.find((candidate) => candidate.id === id);
  if (item === undefined) throw new Error("ไม่พบอุปกรณ์ที่ต้องการยืม");
  if (item.status !== "available") throw new Error("อุปกรณ์ชิ้นนี้ถูกยืมอยู่แล้ว");
  if (countHeld(items, userId) >= MAX_BORROW) {
    throw new Error("ยืมได้ไม่เกิน " + MAX_BORROW + " ชิ้นต่อคน");
  }

  return items.map((current) => {
    if (current.id !== id) return current;
    const borrowed: Equipment = { ...current, status: "borrowed", borrowedBy: userId };
    return borrowed;
  });
}

/** คืนอุปกรณ์ที่ถูกยืมอยู่ และลบ borrowedBy ออกจากรายการใหม่ */
export function returnItem(items: readonly Equipment[], id: number): Equipment[] {
  const item = items.find((candidate) => candidate.id === id);
  if (item === undefined) throw new Error("ไม่พบอุปกรณ์ที่ต้องการคืน");
  if (item.status !== "borrowed") throw new Error("อุปกรณ์ชิ้นนี้ไม่ได้ถูกยืมอยู่");

  return items.map((current) => {
    if (current.id !== id) return current;
    const available: Equipment = {
      id: current.id,
      name: current.name,
      status: "available",
    };
    return available;
  });
}

/** เพิ่มอุปกรณ์ใหม่ด้วย id สูงสุดเดิมบวกหนึ่ง */
export function addItem(items: readonly Equipment[], name: string): Equipment[] {
  const trimmedName = name.trim();
  if (trimmedName.length === 0) throw new Error("กรุณากรอกชื่ออุปกรณ์");

  const greatestId = items.reduce((highest, item) => Math.max(highest, item.id), 0);
  const added: Equipment = {
    id: greatestId + 1,
    name: trimmedName,
    status: "available",
  };
  return [...items, added];
}

/** ลบอุปกรณ์ตาม id ด้วยการกรอง array ชุดใหม่ */
export function removeItem(items: readonly Equipment[], id: number): Equipment[] {
  const item = items.find((candidate) => candidate.id === id);
  if (item === undefined) throw new Error("ไม่พบอุปกรณ์ที่ต้องการลบ");
  return items.filter((candidate) => candidate.id !== id);
}
