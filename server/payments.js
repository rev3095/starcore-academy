'use strict';
/**
 * Payment confirmation.
 *  - toss : Toss Payments "결제 승인" API (POST /v1/payments/confirm)
 *  - mock : simulated success (offline demo)
 */
const provider = () => (process.env.PAYMENT_PROVIDER || 'toss').toLowerCase();

async function confirmToss({ paymentKey, orderId, amount }) {
  const secret = process.env.TOSS_SECRET_KEY || 'test_gsk_docs_OaPz8L5KdmQXkzRz3y47BMw6';
  const auth = Buffer.from(`${secret}:`).toString('base64');
  const res = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ paymentKey, orderId, amount }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'PAYMENT_CONFIRM_FAILED');
    err.code = data.code || 'PAYMENT_CONFIRM_FAILED';
    throw err;
  }
  return {
    method: data.method || data.easyPay?.provider || 'CARD',
    receiptUrl: data.receipt?.url || null,
    paymentKey: data.paymentKey || paymentKey,
  };
}

async function confirm(params) {
  if (provider() === 'mock') {
    return { method: '모의결제(TEST)', receiptUrl: null, paymentKey: params.paymentKey || `mock_${Date.now()}` };
  }
  return confirmToss(params);
}

function publicConfig() {
  return {
    provider: provider(),
    tossClientKey: provider() === 'toss' ? (process.env.TOSS_CLIENT_KEY || 'test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm') : null,
  };
}

module.exports = { confirm, publicConfig };
