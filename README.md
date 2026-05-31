# Invoicely

> A premium, 100% client-side invoice & PDF generator — fill a form, watch a live preview, and download a pixel-perfect A4 invoice. No sign-up, no backend, your data never leaves the browser.

## Screenshots

| Light | Dark |
| :---: | :---: |
| ![Invoicely — light mode](screenshots/light.png) | ![Invoicely — dark mode](screenshots/dark.png) |

## Features

- **Live invoice preview** that updates as you type, styled like real business stationery.
- **Sender & client details** — business name, address, email/phone, and bill-to info.
- **Invoice metadata** — invoice number, issue date, and due date.
- **Dynamic line items** — add/remove rows; each line auto-calculates its total.
- **Smart totals** — auto subtotal, configurable tax rate (%), optional flat discount, and grand total.
- **Multi-currency** — IDR, USD, EUR, GBP, SGD with locale-aware number formatting.
- **Notes & terms** field for payment instructions or a thank-you note.
- **Download as PDF** — renders the styled preview into a clean, multi-page A4 PDF via `jspdf` + `html2canvas`.
- **Auto-save draft** to `localStorage` and restore it on reload.
- **Dark mode** app chrome with a persisted toggle (the invoice paper always stays light).
- Fully responsive across mobile and desktop, with subtle shadows, smooth transitions, and sensible sample data on first load.

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/) for PDF export
- Browser `localStorage` for draft persistence

## Getting Started

```bash
yarn install
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Build

```bash
yarn build
yarn start
```

## Deploy

Deploy in one click to [Vercel](https://vercel.com/new) — import the repository and Vercel auto-detects the Next.js framework. No environment variables required.

## License

[MIT](https://opensource.org/licenses/MIT)
