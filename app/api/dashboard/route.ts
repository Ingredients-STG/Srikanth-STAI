/**
 * API Route: Dashboard Summary
 * 
 * Proxies requests to the backend API Gateway.
 * Keeps API keys and base URLs server-side only.
 */

import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL;
const API_KEY = process.env.API_KEY;

export async function GET(request: NextRequest) {
  try {
    if (!API_BASE_URL) {
      return NextResponse.json(
        { error: 'API_BASE_URL not configured' },
        { status: 500 }
      );
    }

    // Build request URL
    const url = `${API_BASE_URL}/dashboard/summary`;
    
    // Prepare headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    // Add API key if provided
    if (API_KEY) {
      headers['x-api-key'] = API_KEY;
    }

    // Fetch from backend API
    const response = await fetch(url, {
      method: 'GET',
      headers,
      cache: 'no-store', // Always fetch fresh data
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Backend API error: ${response.status} - ${errorText}`);
      return NextResponse.json(
        { error: `Backend API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store, must-revalidate',
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}

