# Auktrafi Frontend AI Development Guide

## Project Overview
Auktrafi is a decentralized real estate booking platform using Next.js 16, TypeScript, and blockchain technologies. The platform enables property owners to tokenize properties as vaults with daily sub-vaults for flexible bookings and auctions.

## Key Architecture Patterns

### 1. Daily Sub-Vault System
- Each property (parent vault) contains independent daily sub-vaults
- Sub-vault states: FREE → AUCTION → SETTLED
- See `src/hooks/useDailySubVaults.ts` for core booking logic
- Example: `src/components/vault/DailyBookingFlow.tsx` implements the 5-step booking process

### 2. Smart Contract Integration
- Contract interactions done via custom hooks in `src/hooks/`
- Always use existing hooks like `useDigitalHouseFactory` and `useDigitalHouseVault`
- Contract ABIs in `src/contracts/abis/`
- Addresses configured per chain in `src/contracts/addresses/`

### 3. Calendar and Booking UI
- Interactive calendar in `src/components/calendar/DailySubVaultsCalendar.tsx`
- Color coding: 🟢 FREE, 🟡 AUCTION, 🔴 SETTLED, ⚪ AVAILABLE
- Multi-day selection supported with continuous range validation
- Follow patterns in `DayCell.tsx` for consistent date handling

### 4. Authentication and Wallet
- Privy handles wallet authentication (embedded wallets)
- Protected routes wrapped with `AuthGuard.tsx`
- Network switching via `NetworkSwitcher.tsx`
- PYUSD token approvals managed by `usePYUSDApproval.ts`

## Development Workflow

### Environment Setup
```bash
cp env.example .env.local
# Required vars:
# NEXT_PUBLIC_PRIVY_APP_ID
# NEXT_PUBLIC_ALCHEMY_API_KEY
```

### Testing Changes
1. Use Sepolia testnet (Chain ID: 11155111) for development
2. Test with test PYUSD tokens before production
3. Verify changes work on both Sepolia and Arbitrum Sepolia

## Common Patterns

### Contract Interactions
```typescript
// Always use hooks for contract calls
const { createVault } = useDigitalHouseFactory()
const { withdrawEarnings } = useDigitalHouseVault(vaultId)

// Handle loading and error states
if (isLoading) return <LoadingSpinner />
if (error) return <ErrorMessage error={error} />
```

### Date Handling
```typescript
// Always use UTC for blockchain timestamps
const timestamp = dayjs.utc(date).startOf('day').unix()

// Use DayCell component for consistent styling
<DayCell 
  date={date}
  status={subVaultStatus}
  isSelected={isSelected}
/>
```

### Component Architecture
- Keep blockchain logic in hooks
- UI components in `components/ui/` are purely presentational
- Business logic components handle data fetching and state
- Use ErrorBoundary for graceful error handling

## Integration Points

### Smart Contracts
- Factory: Creates parent vaults and manages availability
- Vault: Handles bookings and access codes
- PYUSD: Stablecoin for payments (needs approval)

### External Services
- Privy: Wallet authentication and management
- Alchemy: RPC provider for blockchain access

## Anti-patterns to Avoid
- Don't make direct contract calls - use hooks
- Don't store sensitive data (access codes) in local storage
- Don't handle dates in local timezone - use UTC
- Don't mutate blockchain state without optimistic updates
- Don't bypass NetworkChecker for chain validation

## Performance Considerations
- Use React Query for smart contract data caching
- Implement optimistic updates for better UX
- Batch blockchain reads where possible
- Memoize expensive calendar calculations

## Quick Reference
- Main booking flow: `marketplace/[vaultId]/page.tsx`
- Owner dashboard: `ownerships/page.tsx`
- User bookings: `reservations/page.tsx`
- Core hooks: `src/hooks/use*.ts`
- UI components: `src/components/ui/`