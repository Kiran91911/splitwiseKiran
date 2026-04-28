# Refactoring TODO: Professional + Reusable Components

## 1. UI Components (Reusable)
- [x] src/components/ui/Button.jsx — Primary, secondary, danger, small, ghost variants
- [x] src/components/ui/Input.jsx — Text, email, password, number, select with label + error
- [x] src/components/ui/Tabs.jsx — Tab navigation component
- [x] src/components/ui/Card.jsx — Card container wrapper
- [x] src/components/ui/Loading.jsx — Loading spinner/screen
- [x] src/components/ui/EmptyState.jsx — Empty state message

## 2. Custom Hooks
- [x] src/hooks/useForm.js — Form state, validation, submit handler
- [x] src/hooks/useToggle.js — Boolean toggle hook
- [x] src/hooks/useAuth.js — Auth-related operations (login, register, logout)

## 3. Utilities
- [x] src/lib/api.js — Centralized API client with interceptors
- [x] src/lib/utils.js — Formatting helpers (currency, date)
- [x] src/lib/constants.js — Constants (API_URL, etc.)

## 4. Feature Components
- [x] src/components/auth/AuthScreen.jsx
- [x] src/components/auth/LoginForm.jsx
- [x] src/components/auth/RegisterForm.jsx
- [x] src/components/layout/Header.jsx — Sidebar header with user info
- [x] src/components/layout/Sidebar.jsx
- [x] src/components/groups/GroupList.jsx
- [x] src/components/groups/AddGroupForm.jsx
- [x] src/components/groups/GroupDetail.jsx
- [x] src/components/expenses/ExpenseTab.jsx
- [x] src/components/expenses/ExpenseForm.jsx
- [x] src/components/expenses/ExpenseItem.jsx
- [x] src/components/members/MembersTab.jsx
- [x] src/components/members/MemberItem.jsx
- [x] src/components/invite/InviteTab.jsx

## 5. Core Files
- [x] src/context.jsx — Cleaned context using utils
- [x] src/App.jsx — Composed from feature components only
- [x] src/index.css — Organized by component sections

## 6. Backend
- [x] server.js — Organized: middleware → helpers → routes → error handler

## Status: COMPLETE

