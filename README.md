# Forge Starter

**An industrial storefront for Medusa retail and Manta company purchasing.**

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and shadcn/ui, with Geist typography and original industrial imagery. Connect it to a **Medusa 2** backend for retail commerce, or to Manta for company purchasing and mixed B2C/B2B commerce.

Forge presents components, tooling and workshop supplies with its own industrial visual identity. Derived from [Starter Manta](https://github.com/manta-js/starter-manta), it uses the same commerce, account, company workspace and checkout protocols.

![Forge homepage](docs/images/homepage.png)

## Choose your mode

| Mode | Backend | Experience |
| --- | --- | --- |
| `b2c` | Medusa 2 | Public storefront, guest shopping and personal customer accounts. No Manta plugin required. |
| `mixed` | Medusa 2 + Manta | Retail storefront and separate company workspaces. |
| `b2b` | Medusa 2 + Manta | Private company shopping after sign-in. |

Set `MANTA_COMMERCE_MODE` on the server. B2C is the default. Forge is the industrial theme; using its retail storefront does not require the Manta backend extensions. The business features below require Manta Core and its matching backend integration.

## Retail storefront

- Editorial homepage and collection navigation.
- Product search, filters and sorting.
- Product pages with variant selection and quantities.
- Cart drawer and guest or customer checkout.
- Delivery options and backend totals reviewed before ordering.
- Customer registration, sign-in, password recovery, profile and delivery address.
- Order history and confirmation pages.
- Responsive layouts and original Forge industrial imagery.

The catalog, prices and orders come from your Medusa backend. Product data and database seeding belong in that backend, not in this repository. Changing the theme does not convert an existing catalog into industrial product data. Prepare your products, images, options, regional prices and sales channel assignments in the backend; Forge contains no backend seed or database export.

Variants retain their backend IDs, SKUs and complete option values. Multioption products display the full combination, so choices such as diameter and finish remain distinct. Cart actions submit the selected variant ID, using the same functional protocol as Starter Manta.

![Forge industrial collection page](docs/images/collection.png)

## Business workspaces with Manta

Switching to a company opens a dedicated application layout with a sidebar, company context and compact search. Customers can switch between their authorized companies and return to their personal account.

- Company catalog and backend-calculated prices.
- Separate carts and orders for each company.
- Quick reorder with variant and quantity selection.
- Company account overview and delivery address.
- Team members, invitations, invitation renewal and revocation.
- Merchant-reviewed, immediate or invitation-only business access, according to your backend settings.

These features require **Manta**. They are not enabled on a standard Medusa-only backend. Permissions and company membership are checked by the backend.

![Forge business catalog](docs/images/business-catalog.png)

![Forge company team](docs/images/business-team.png)

## Installation

### 1. Choose your backend

- **B2C only:** [install Medusa with create-medusa-app](https://docs.medusajs.com/resources/create-medusa-app).

  ```sh
  npx create-medusa-app@latest my-store
  ```

- **B2B or B2C + B2B:** [install Manta with create-manta-app](https://github.com/manta-js/mantajs/tree/main/packages/create-manta-app#start-a-project). Choose the company-only or mixed profile and follow the creator's current installation instructions.

If you already have a Medusa 2 backend, keep it and connect this storefront to it. Manta company features additionally require the matching Manta backend setup. This repository contains only the storefront. Clone Forge directly in the next step; the Manta CLI's available storefront choices are documented in its own instructions.

### 2. Clone and install the storefront

Use **Node.js 24.x**.

```sh
git clone https://github.com/manta-js/starter-forge.git
cd starter-forge
npm ci
cp .env.example .env.local
```

### 3. Connect to Medusa

Set your backend's connection values in `.env.local`:

```dotenv
MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_your_medusa_publishable_key
MEDUSA_REGION_ID=reg_your_region
MEDUSA_SALES_CHANNEL_ID=sc_your_sales_channel

MANTA_COMMERCE_MODE=b2c
MANTA_COOKIE_SECRET=replace-with-a-random-secret-at-least-32-characters-long
MANTA_COOKIE_SECURE=false
```

The **Medusa variables** select the backend, Store API key, pricing region and sales channel. Use the same names whether the backend runs plain Medusa or Manta. Your backend must have products priced for that region/channel and delivery options configured.

The **Manta variables** configure the theme's mode and signed session cookies. They do not install or activate a backend plugin. Generate the cookie secret locally:

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Use a publishable Store key, never an Admin key. Keep `.env.local` out of Git. The previous `MANTA_BACKEND_URL`, `MANTA_PUBLISHABLE_KEY`, `MANTA_REGION_ID` and `MANTA_SALES_CHANNEL_ID` names remain accepted for existing installations; the Medusa names take precedence.

### 4. Start

```sh
npm run dev
```

Open **http://localhost:8000**. Browse your backend's catalog in retail mode, or sign in with a company customer in a Manta business mode. If the catalog is empty, check the selected region, publishable key's sales channel, product publication and prices in your backend.

## Customization and deployment

Start with `src/components/storefront.tsx` for retail views, `src/components/accounts.tsx` for account/workspace views, `src/components/shells.tsx` for navigation and `src/app/globals.css` for the theme. Customize the industrial homepage in `src/components/forge-home.tsx`, editorial content in `src/components/forge-editorial.ts` and identity in `src/components/forge-brand.tsx`. Original Forge imagery is in `public/media/forge/`. Replace the demonstration editorial content, branding and policy text with your own store's content.

The theme's sample currency display is EUR. Checkout currently uses Medusa's `pp_system_default` system provider; connect your live payment provider and adapt currency formatting for your store before taking real payments.

```sh
npm test
npm run typecheck
npm run lint
npm run build
PORT=8000 npm start
```

For HTTPS, set `MANTA_COOKIE_SECURE=true` and `MANTA_PUBLIC_ORIGIN=https://your-store.example` on the deployment server. Configure backend email delivery to use password recovery and invitation emails, and configure allowed storefront origins for your deployment.

## Validation scope

Candidate `720db56` passed a fresh run of **46 unit tests**, TypeScript checks, lint and a production build. The shared private storefront acceptance suite previously recorded **113 checks** for the functional baseline `b8a0b4e` with Manta Core: **60 mixed-mode** checks and **53 B2B** checks. Those acceptance results remain historical evidence for that baseline; they have not been rerun as a full acceptance campaign for `720db56`. These results cover the recorded backend compositions and data; they do not establish universal backend compatibility or production readiness.

Pure Medusa B2C without Manta Core, optional plugin facades, SMTP delivery, live payment providers and load behavior have not been qualified by these checks. The acceptance scenarios and environment receipts belong to the private suite and are not bundled in this repository. Local product tests remain available through `npm test`.

The four images above show the running Forge storefront connected to an isolated QA backend with an industrial-only demonstration catalog. They illustrate the theme and selected data; cloning the storefront does not provision that catalog or its business accounts.

## License

[MIT](LICENSE). Forge derives from the MIT-licensed Manta starter; provenance is recorded in [SOURCE.json](SOURCE.json). Original Forge industrial assets, retained Manta assets, Geist and the other bundled fonts are described in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), with font licenses alongside the files.
