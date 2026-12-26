-- Ticket 002: thử lại có giãn cách và nhớ kênh đã gửi cho worker đọc outbox_events.
-- Phải chạy trước khi bật worker; chạy lại nhiều lần vẫn an toàn.

ALTER TABLE outbox_events
  -- Thời điểm sớm nhất được nhận lại; cũng là hạn giữ chỗ khi một worker đang gửi.
  ADD COLUMN IF NOT EXISTS next_attempt_at timestamptz NOT NULL DEFAULT now(),
  -- Kênh đã gửi thành công, để lần thử lại không gửi trùng (ví dụ Telegram xong, email lỗi).
  ADD COLUMN IF NOT EXISTS delivered_channels text[] NOT NULL DEFAULT '{}';
