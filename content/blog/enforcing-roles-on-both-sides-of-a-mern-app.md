---
title: Enforcing roles on both sides of a MERN app
summary: Why hiding a button is not access control, and how an ERP with five roles checks permissions in the API, the database query and the interface.
category: Full-stack
status: draft
---

This is an outline for an article based on building ERP One. It is not published yet.

## One matrix, two enforcers

- A single module access matrix defines what each of the five roles can see and do.
- The server enforces it in middleware and by scoping database queries. The browser uses it for route guards and to hide what a role cannot use.

```js
// Sketch: the same matrix drives the API and the UI
export const access = {
  superAdmin: ["*"],
  marketing: ["campaigns", "leads", "reports"],
  designer: ["projects", "tasks", "designLibrary"],
};

export function can(role, module) {
  const allowed = access[role] ?? [];
  return allowed.includes("*") || allowed.includes(module);
}
```

## Scoping queries, not just routes

- A route check stops the wrong person reaching an endpoint. A scoped query stops the right person seeing the wrong records.

## Accounts without self-sign-up

- Admins create accounts, the system generates an employee ID and emails it, and the user changes their password on first login.
