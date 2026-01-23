import { NextResponse } from 'next/server';

async function handleRegister(data) {
  const {
    first_name,
    last_name,
    organization,
    title,
    address,
    email,
    phone,

    invoice_name,
    invoice_email,

    other_workshops = [],
    price_selection = [],
    marketing_consent = [],
    referral_source = [],

    source
  } = data;

  // 基础校验（按你表单的 required）
  if (!first_name || !last_name || !email || !phone || !address) {
    throw new Error('Missing required fields');
  }

  const normalized = {
    applicant: {
      firstName: first_name,
      lastName: last_name,
      email,
      phone,
      address,
      organization,
      title
    },

    invoice: {
      name: invoice_name || `${first_name} ${last_name}`,
      email: invoice_email || email,
      priceCode: price_selection[0] || null
    },

    preferences: {
      otherWorkshops: other_workshops,
      marketingConsent: marketing_consent.includes('yes'),
      referralSource: referral_source
    },

    meta: {
      source,
      receivedAt: new Date().toISOString()
    }
  };

  console.log('Normalized registration:', normalized);

  /**
   * 这里后面可以继续做：
   * - 写数据库
   * - 生成 invoice
   * - 调 Mailjet / Resend
   */

  return {
    id: Date.now(),
    ...normalized
  };
}

export async function POST(request) {
  try {
    const body = await request.json();

    const result = await handleRegister(body);

    return NextResponse.json(
      { success: true, data: result },
      { status: 200 }
    );
  } catch (err) {
    console.error('Register API error:', err.message);

    return NextResponse.json(
      { success: false, error: err.message },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Register API is running',
    expectedSource: 'ninja-forms'
  });
}
