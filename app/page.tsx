'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth/context';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Streamline Your Art Commission Workflow
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Manage inquiries, quotes, revisions, and payments all in one place
        </p>

        {!user ? (
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/login"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-semibold"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 font-semibold"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <Link
            href="/commissions"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-semibold inline-block"
          >
            View Your Commissions
          </Link>
        )}
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">📋 Manage Inquiries</h3>
          <p className="text-gray-600">
            Track all client inquiries in one dashboard
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">💰 Handle Payments</h3>
          <p className="text-gray-600">
            Collect deposits and final payments securely
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">✏️ Revisions</h3>
          <p className="text-gray-600">
            Manage revisions and client feedback seamlessly
          </p>
        </div>
      </section>
    </div>
  );
}
