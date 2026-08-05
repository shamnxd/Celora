import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  return NextResponse.json({
    success: true,
    data: { id, name: "Sample Customer" },
  });
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { id } = await params;
  try {
    const body = await request.json();
    return NextResponse.json({
      success: true,
      data: { id, ...body },
      message: "Customer updated successfully",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid payload" },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  return NextResponse.json({
    success: true,
    message: `Customer ${id} deleted successfully`,
  });
}
