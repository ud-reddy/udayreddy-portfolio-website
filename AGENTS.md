# Project architecture

- Keep the portfolio pages as individual React Router routes in `src/pages`, nested under `PortfolioLayout` for one shared header and footer; this lets each page grow independently.
- Use router links for internal navigation and keep existing section components as page content to preserve the established visual design.