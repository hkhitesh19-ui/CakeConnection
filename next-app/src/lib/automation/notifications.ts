import nodemailer from 'nodemailer';

export interface OrderStatusNotificationPayload {
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  orderStatus: string;
}

const STATUS_MESSAGES: Record<string, string> = {
  confirmed: 'Your cake order is confirmed and queued in our live eggless kitchen!',
  baking: 'Chef Bipul Singh’s team is freshly baking & frosting your cake right now.',
  out_for_delivery: 'Your cake is chilled, packed, and out for doorstep delivery in Vadodara.',
  delivered: 'Your cake has been delivered! Thank you for celebrating with CakeConnection.',
};

/**
 * Automated Order Lifecycle Notification Dispatcher (Email + WhatsApp Webhook).
 * Never throws to avoid blocking order status transitions.
 */
export async function dispatchOrderStatusNotification(
  payload: OrderStatusNotificationPayload
): Promise<{ emailSent: boolean; whatsappSent: boolean }> {
  let emailSent = false;
  let whatsappSent = false;

  const statusKey = payload.orderStatus.toLowerCase().replace(/\s+/g, '_');
  const messageText =
    STATUS_MESSAGES[statusKey] || `Your order status is now: ${payload.orderStatus}.`;

  // 1. Automated Email via Gmail SMTP
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (emailUser && emailPass && payload.customerEmail) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: emailUser, pass: emailPass },
      });
      await transporter.sendMail({
        from: `"CakeConnection Vadodara" <${emailUser}>`,
        to: payload.customerEmail,
        subject: `Order #${payload.orderNumber} Update: ${payload.orderStatus}`,
        html: `<div style="font-family:sans-serif;max-width:520px;margin:auto;padding:20px;border:1px solid #f1f5f9;border-radius:12px;">
          <h2 style="color:#D81B60;">CakeConnection Order Update</h2>
          <p>Hi ${payload.customerName || 'Valued Customer'},</p>
          <p>${messageText}</p>
          <p><strong>Order ID:</strong> #${payload.orderNumber}<br/><strong>Status:</strong> ${payload.orderStatus}</p>
          <p style="font-size:12px;color:#64748b;">Need help? WhatsApp us at +91 72038 24012</p>
        </div>`,
      });
      emailSent = true;
    } catch {
      emailSent = false;
    }
  }

  // 2. Automated WhatsApp Cloud API / Webhook (when configured)
  const waToken = process.env.WHATSAPP_CLOUD_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (waToken && waPhoneId && payload.customerPhone) {
    try {
      const cleanPhone = payload.customerPhone.replace(/\D/g, '').slice(-10);
      const res = await fetch(`https://graph.facebook.com/v19.0/${waPhoneId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${waToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: `91${cleanPhone}`,
          type: 'text',
          text: { body: `🎂 CakeConnection #${payload.orderNumber}: ${messageText}` },
        }),
      });
      whatsappSent = res.ok;
    } catch {
      whatsappSent = false;
    }
  }

  return { emailSent, whatsappSent };
}

export interface RetentionReminderPayload {
  type: 'abandoned_cart' | 'occasion_reminder';
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  occasionLabel?: string;
  cartSubtotal?: number;
}

/**
 * Automated Retention Dispatcher (Abandoned Cart & Birthday/Anniversary Reminders).
 */
export async function dispatchRetentionReminder(
  payload: RetentionReminderPayload
): Promise<{ emailSent: boolean; whatsappSent: boolean }> {
  let emailSent = false;
  let whatsappSent = false;

  const subject =
    payload.type === 'abandoned_cart'
      ? 'Sweet treat waiting in your CakeConnection cart! 🎂'
      : `Your ${payload.occasionLabel || 'Special Day'} is coming! Enjoy 10% OFF 🎁`;

  const bodyText =
    payload.type === 'abandoned_cart'
      ? `Hi ${payload.customerName || 'there'}, your celebration cake (₹${payload.cartSubtotal || 599}) is waiting! Complete your order with code WELCOME10 for 10% OFF.`
      : `Hi ${payload.customerName || 'there'}, your ${payload.occasionLabel || 'special day'} is approaching! Celebrate again with CakeConnection Vadodara — use code WELCOME10 for 10% OFF.`;

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (emailUser && emailPass && payload.customerEmail) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: emailUser, pass: emailPass },
      });
      await transporter.sendMail({
        from: `"CakeConnection Vadodara" <${emailUser}>`,
        to: payload.customerEmail,
        subject,
        html: `<div style="font-family:sans-serif;max-width:520px;margin:auto;padding:20px;border:1px solid #f1f5f9;border-radius:12px;">
          <h2 style="color:#D81B60;">CakeConnection Vadodara</h2>
          <p>${bodyText}</p>
          <p><a href="https://cakeconnection.in/cart" style="display:inline-block;padding:10px 20px;background:#D81B60;color:#fff;border-radius:8px;text-decoration:none;">Complete Your Celebration →</a></p>
        </div>`,
      });
      emailSent = true;
    } catch {
      emailSent = false;
    }
  }

  const waToken = process.env.WHATSAPP_CLOUD_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (waToken && waPhoneId && payload.customerPhone) {
    try {
      const cleanPhone = payload.customerPhone.replace(/\D/g, '').slice(-10);
      const res = await fetch(`https://graph.facebook.com/v19.0/${waPhoneId}/messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${waToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: `91${cleanPhone}`,
          type: 'text',
          text: { body: bodyText },
        }),
      });
      whatsappSent = res.ok;
    } catch {
      whatsappSent = false;
    }
  }

  return { emailSent, whatsappSent };
}
