// หน้าจอ: DOM และ event (CP5–CP6)
// main.ts ไม่มี business rules เอง ทุกปุ่มเรียกฟังก์ชันใน borrowRules.ts
// ลำดับทุกครั้ง: event -> กฎ -> saveItems -> render
import type { Equipment } from "../types";
import { loadItems, saveItems } from "../data/store";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "../domain/borrowRules";

// ผู้ยืมของแอปนี้
const USER_ID = "ก้อง";

// querySelector อาจได้ null และได้ type กว้าง ๆ เป็น Element
// จึงเช็คด้วย instanceof ก่อนใช้ โดยไม่ใช้ type assertion
const list = document.querySelector("#equipment-list");
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");
if (!(list instanceof HTMLUListElement)) throw new Error('ไม่พบ <ul id="equipment-list">');
if (!(summary instanceof HTMLParagraphElement)) throw new Error('ไม่พบ <p id="summary">');
if (!(message instanceof HTMLParagraphElement)) throw new Error('ไม่พบ <p id="message">');

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-name");
if (!(form instanceof HTMLFormElement)) throw new Error('ไม่พบ <form id="add-form">');
if (!(input instanceof HTMLInputElement)) throw new Error('ไม่พบ <input id="new-name">');

// ข้อมูลอยู่ในตัวแปรนี้ที่เดียว หน้าจอวาดจากตัวแปรนี้
let items: Equipment[] = loadItems();

// ส่งข้อความว่างเพื่อซ่อนข้อความเก่า
const showMessage = (text: string, kind: "error" | "info" = "error"): void => {
  message.textContent = text;
  message.dataset.kind = kind;
  message.hidden = text === "";
};

// วาดรายการอุปกรณ์และจำนวนชิ้นที่ยังว่าง
const render = (current: readonly Equipment[]): void => {
  list.replaceChildren();
  summary.textContent =
    "มีอุปกรณ์ " + current.length + " รายการ · ว่าง " + listAvailable(current).length;

  const makeButton = (label: string, action: string, id: number): HTMLButtonElement => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.id = String(id);
    button.dataset.action = action;
    return button;
  };

  for (const item of current) {
    const row = document.createElement("li");
    const description = document.createElement("span");
    if (item.status === "available") {
      description.textContent = item.name + " · ว่าง";
      row.append(description, makeButton("ยืม", "borrow", item.id));
    } else {
      const borrower = item.borrowedBy;
      description.textContent =
        borrower === undefined
          ? item.name + " · ถูกยืมอยู่"
          : item.name + " · " + borrower + "ยืม";
      row.append(description, makeButton("คืน", "return", item.id));
    }
    row.append(makeButton("ลบ", "remove", item.id));
    list.append(row);
  }
};

const showError = (error: unknown): void => {
  showMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    items = addItem(items, input.value);
    saveItems(items);
    render(items);
    input.value = "";
    showMessage("");
  } catch (error) {
    showError(error);
  }
});

// ผูก click ที่ list ครั้งเดียว แล้วเลือกกฎตาม dataset.action
list.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const idValue = target.dataset.id;
  if (idValue === undefined) return;
  const id = Number(idValue);
  if (Number.isNaN(id)) {
    showMessage("รหัสอุปกรณ์ไม่ถูกต้อง");
    return;
  }

  try {
    const action = target.dataset.action;
    if (action === "borrow") {
      items = borrowItem(items, id, USER_ID);
    } else if (action === "return") {
      items = returnItem(items, id);
    } else if (action === "remove") {
      items = removeItem(items, id);
    } else {
      return;
    }

    saveItems(items);
    render(items);
    showMessage("");
  } catch (error) {
    showError(error);
  }
});

render(items);
showMessage("ยืมในชื่อ " + USER_ID, "info");
// หน้าจอ: DOM และ event (CP5–CP6)
// main.ts ไม่มี business rules เอง ทุกปุ่มเรียกฟังก์ชันใน borrowRules.ts
// ลำดับทุกครั้ง: event -> กฎ -> saveItems -> render
import type { Equipment } from "../types";
import { loadItems, saveItems } from "../data/store";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "../domain/borrowRules";

// ผู้ยืมของแอปนี้
const USER_ID = "ก้อง";

// querySelector อาจได้ null และได้ type กว้าง ๆ เป็น Element
// จึงเช็คด้วย instanceof ก่อนใช้ โดยไม่ใช้ type assertion
const list = document.querySelector("#equipment-list");
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");
if (!(list instanceof HTMLUListElement)) throw new Error("ไม่พบ <ul id="equipment-list">");
if (!(summary instanceof HTMLParagraphElement)) throw new Error("ไม่พบ <p id="summary">");
if (!(message instanceof HTMLParagraphElement)) throw new Error("ไม่พบ <p id="message">");

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-name");
if (!(form instanceof HTMLFormElement)) throw new Error("ไม่พบ <form id="add-form">");
if (!(input instanceof HTMLInputElement)) throw new Error("ไม่พบ <input id="new-name">");

// ข้อมูลอยู่ในตัวแปรนี้ที่เดียว หน้าจอวาดจากตัวแปรนี้
let items: Equipment[] = loadItems();

// ส่งข้อความว่างเพื่อซ่อนข้อความเก่า
const showMessage = (text: string, kind: "error" | "info" = "error"): void => {
  message.textContent = text;
  message.dataset.kind = kind;
  message.hidden = text === "";
};

// วาดรายการอุปกรณ์และจำนวนชิ้นที่ยังว่าง
const render = (current: readonly Equipment[]): void => {
  list.replaceChildren();
  summary.textContent =
    "มีอุปกรณ์ " + current.length + " รายการ · ว่าง " + listAvailable(current).length;

  const makeButton = (label: string, action: string, id: number): HTMLButtonElement => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.id = String(id);
    button.dataset.action = action;
    return button;
  };

  for (const item of current) {
    const row = document.createElement("li");
    const description = document.createElement("span");
    if (item.status === "available") {
      description.textContent = item.name + " · ว่าง";
      row.append(description, makeButton("ยืม", "borrow", item.id));
    } else {
      const borrower = item.borrowedBy;
      description.textContent =
        borrower === undefined
          ? item.name + " · ถูกยืมอยู่"
          : item.name + " · " + borrower + "ยืม";
      row.append(description, makeButton("คืน", "return", item.id));
    }
    row.append(makeButton("ลบ", "remove", item.id));
    list.append(row);
  }
};

const showError = (error: unknown): void => {
  showMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    items = addItem(items, input.value);
    saveItems(items);
    render(items);
    input.value = "";
    showMessage("");
  } catch (error) {
    showError(error);
  }
});

// ผูก click ที่ list ครั้งเดียว แล้วเลือกกฎตาม dataset.action
list.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const idValue = target.dataset.id;
  if (idValue === undefined) return;
  const id = Number(idValue);
  if (Number.isNaN(id)) {
    showMessage("รหัสอุปกรณ์ไม่ถูกต้อง");
    return;
  }

  try {
    const action = target.dataset.action;
    if (action === "borrow") {
      items = borrowItem(items, id, USER_ID);
    } else if (action === "return") {
      items = returnItem(items, id);
    } else if (action === "remove") {
      items = removeItem(items, id);
    } else {
      return;
    }

    saveItems(items);
    render(items);
    showMessage("");
  } catch (error) {
    showError(error);
  }
});

render(items);
showMessage("ยืมในชื่อ " + USER_ID, "info");
