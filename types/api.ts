export interface Vendor {
  id: string;
  name: string;
}

export interface Voucher {
  id: string;
  vendor_id: string;
  code: string;
  name: string;
  description: string;
  type: 'fixed' | 'percentage';
  value: number;
  max_discount_amount: number | null;
  min_purchase_amount: number;
  quota: number;
  used_count: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  formatted_value: string;
  formatted_min_purchase: string;
  vendor: Vendor;
}

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}
