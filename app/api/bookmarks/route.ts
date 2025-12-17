import { NextResponse } from "next/server";

interface Bookmark {
  link: string;
}

// In-memory storage (resets on server restart)
const bookmarks: Bookmark[] = [];

export async function GET() {
  return NextResponse.json(bookmarks);
}

export async function POST(request: Request) {
  const body = await request.json();
  const bookmark: Bookmark = { link: body.link };
  bookmarks.push(bookmark);
  return NextResponse.json(bookmark, { status: 201 });
}
