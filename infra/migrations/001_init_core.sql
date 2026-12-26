CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Nhóm CRM: lưu RFQ từ web B2B, khóa chống trùng theo idempotency_key
CREATE TABLE IF NOT EXISTS crm_rfqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rfq_code text NOT NULL UNIQUE,
  idempotency_key text NOT NULL UNIQUE,
  company_name text NOT NULL,
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  country_code text NOT NULL,
  incoterm text NOT NULL CHECK (incoterm IN ('FOB', 'CIF', 'DDP')),
  port_unlocode text,
  require_co_cq boolean NOT NULL DEFAULT false,
  items jsonb NOT NULL,
  draft_quote jsonb,
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'quoted_draft', 'approved', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Nhóm ERP: chỉ sinh ra sau khi người trong whitelist Telegram/ERP bấm duyệt
CREATE TABLE IF NOT EXISTS erp_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code text NOT NULL UNIQUE,
  rfq_id uuid NOT NULL UNIQUE REFERENCES crm_rfqs(id),
  approved_by text NOT NULL,
  approved_channel text NOT NULL CHECK (approved_channel IN ('telegram', 'erp')),
  snapshot_quote jsonb NOT NULL,
  status text NOT NULL DEFAULT 'draft_order'
    CHECK (status IN ('draft_order', 'confirmed', 'in_production', 'shipped', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Bảng sự kiện Transactional Outbox nối web B2B -> FastAPI -> n8n -> Telegram
CREATE TABLE IF NOT EXISTS outbox_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  idempotency_key text NOT NULL UNIQUE,
  payload jsonb NOT NULL,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'dispatched', 'failed')),
  attempts integer NOT NULL DEFAULT 0,
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  dispatched_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_outbox_pending
  ON outbox_events (status, created_at)
  WHERE status = 'pending';

-- 4. Chống xử lý lặp webhook Telegram theo update_id
CREATE TABLE IF NOT EXISTS telegram_updates (
  update_id bigint PRIMARY KEY,
  telegram_user_id bigint NOT NULL,
  chat_id bigint NOT NULL,
  action text,
  processed_at timestamptz NOT NULL DEFAULT now()
);
