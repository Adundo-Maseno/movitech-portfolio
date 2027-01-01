/// <reference types="@cloudflare/workers-types" />

declare global {
	namespace App {
		interface Locals {
			adminUser: {
				id: number;
				email: string;
				displayName: string;
			} | null;
		}
		interface Platform {
			env: {
				DB?: D1Database;
				ADMIN_EMAIL?: string;
				ADMIN_PASSWORD?: string;
			};
			context: ExecutionContext;
			caches: CacheStorage;
		}
	}
}

export {};
