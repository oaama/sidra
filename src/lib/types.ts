
export enum GlobalRole {
  FREELANCER = "FREELANCER",
  STUDENT = "STUDENT",
  SIDRA_COUNCIL = "SIDRA_COUNCIL",
  ALSUNIST = "ALSUNIST",
  SHOP_OWNER = "SHOP_OWNER",
  COMPANY_ADMIN = "COMPANY_ADMIN",
  EMPLOYEE = "EMPLOYEE",
  ADMIN = "ADMIN"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: GlobalRole;
  avatar?: string;
  bio?: string;
  location?: string;
}

export type TaskStatus = "TODO" | "IN_PROGRESS" | "COMPLETED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
  sellerId: string;
}

export interface Order {
  id: string;
  userId: string;
  products: Array<{ productId: string; quantity: number; price: number }>;
  totalPrice: number;
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  shippingAddress: string;
  createdAt: string;
}
