import { NextResponse } from 'next/server';

export async function GET() {
  const projects = [
    { 
      id: 1, 
      title: "El-Elyon Game Engine", 
      category: "3D / Gaming", 
      platform: "Web", 
      tags: ["React", "Three.js"],
      author: "GeminiUser1",
      stars: 42
    },
    { 
      id: 2, 
      title: "Antigravity CLI Utils", 
      category: "Tools", 
      platform: "CLI", 
      tags: ["Node.js", "Automation"],
      author: "AntigravityDev",
      stars: 128
    },
    { 
      id: 3, 
      title: "Gemini Mobile Assistant", 
      category: "Productivity", 
      platform: "Mobile", 
      tags: ["Flutter", "AI"],
      author: "MobileWizard",
      stars: 89
    },
  ];

  return NextResponse.json({
    status: 'success',
    data: projects,
    count: projects.length
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // Logic to save to database would go here
  
  return NextResponse.json({
    status: 'success',
    message: 'Project submission received via API',
    data: body
  }, { status: 201 });
}
