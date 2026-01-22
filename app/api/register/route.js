import { NextResponse } from 'next/server';

async function handleRegister(data) {
  const { name, email, subject, message } = data;

  console.log('Handling registration:', data);

  return {
    id: Date.now(),
    name,
    email,
    subject,
    message
  };
}

export async function POST(request) {
  try {
    const body = await request.json();

    const result = await handleRegister(body);
    console.log('Register API POST request received');
    return NextResponse.json(
      { success: true, data: result },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { success: false, error: 'Bad request' },
      { status: 400 }
    );
  }
}

export async function GET() {
  console.log('Register Get API GET request received');
  return NextResponse.json({ message: 'Register API is running' });
}
