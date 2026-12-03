-- Idempotent atomic stock decrement + payment finalization for Razorpay / Bank Transfer
CREATE OR REPLACE FUNCTION public.finalize_paid_order(
  p_order_id UUID,
  p_payment_id TEXT DEFAULT NULL,
  p_signature TEXT DEFAULT NULL,
  p_raw_payload JSONB DEFAULT NULL
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order RECORD;
  v_item RECORD;
  v_stock INTEGER;
BEGIN
  SELECT * INTO v_order FROM public.orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order % not found', p_order_id;
  END IF;

  -- Idempotency guard: if already paid, do not decrement stock again
  IF v_order.payment_status = 'paid' THEN
    RETURN FALSE;
  END IF;

  -- Decrement stock atomically for every order item
  FOR v_item IN SELECT * FROM public.order_items WHERE order_id = p_order_id
  LOOP
    SELECT stock INTO v_stock
    FROM public.product_variants
    WHERE id = v_item.variant_id
    FOR UPDATE;

    IF v_stock IS NULL OR v_stock < v_item.qty THEN
      RAISE EXCEPTION 'Insufficient stock for % (available %, needed %)', v_item.sku, COALESCE(v_stock, 0), v_item.qty;
    END IF;

    UPDATE public.product_variants
    SET stock = stock - v_item.qty
    WHERE id = v_item.variant_id;
  END LOOP;

  UPDATE public.orders
  SET payment_status = 'paid',
      status = CASE WHEN status = 'placed' THEN 'confirmed' ELSE status END
  WHERE id = p_order_id;

  IF p_payment_id IS NOT NULL THEN
    UPDATE public.payments
    SET razorpay_payment_id = p_payment_id,
        razorpay_signature = COALESCE(p_signature, razorpay_signature),
        status = 'captured',
        raw_payload = COALESCE(p_raw_payload, raw_payload)
    WHERE order_id = p_order_id;
  END IF;

  RETURN TRUE;
END;
$$;
