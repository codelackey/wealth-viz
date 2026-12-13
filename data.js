/*
 * Wealth Pyramid Datasets
 * 1. U.S. Households:
 *    - Percentile Cutoffs: 2025 Federal Reserve Survey of Consumer Finances (released Oct 2026)
 *      Portal: https://www.federalreserve.gov/econres/scfindex.htm
 *      Analysis: https://dqydj.com/net-worth-percentiles/
 *    - Wealth Shares: Federal Reserve Distributional Financial Accounts
 *      Release: https://www.federalreserve.gov/releases/efa/efa-distributional-financial-accounts.htm
 * 2. Global Adults (Age 20+):
 *    - UBS Global Wealth Report 2026 (end-2025 global net worth distribution)
 *      Release: https://ubs.com/global/en/media/display-page-ndp/en-20260630-gwr-2026.html
 */
//export 
const datasets = {
  us: {
    mainTitle: "U.S. Household Wealth: Area-Proportional Pyramids",
    popTitle: "1. Share of U.S. Households",
    popCaption: "Area = % of total U.S. households in each tier",
    wealthTitle: "2. Share of Total U.S. Wealth",
    wealthCaption: "Area = % of total U.S. net worth held",
    unitLabel: "U.S. households",
    sources: [
      {
        label: "Federal Reserve Survey of Consumer Finances (2025 SCF)",
        domain: "https://www.federalreserve.gov",
        path: "/econres/scfindex.htm"
      },
      {
        label: "Federal Reserve Distributional Financial Accounts",
        domain: "https://www.federalreserve.gov",
        path: "/releases/efa/efa-distributional-financial-accounts.htm"
      },
      {
        label: "DQYDJ Net Worth Percentiles",
        domain: "https://dqydj.com",
        path: "/net-worth-percentiles/"
      }
    ],
    logFloor: 1000,
    tiers: [
      { name: "Top 0.1%",   cutoff: 62000000, cumPop: 0.001, cumWealth: 0.150, color: "#991b1b" },
      { name: "Top 1%",     cutoff: 16460000, cumPop: 0.010, cumWealth: 0.310, color: "#ea580c" },
      { name: "Top 10%",    cutoff: 2550000,  cumPop: 0.100, cumWealth: 0.730, color: "#eab308" },
      { name: "Top 50%",    cutoff: 215900,   cumPop: 0.500, cumWealth: 0.975, color: "#0d9488" },
      { name: "Bottom 50%", cutoff: 0,        cumPop: 1.000, cumWealth: 1.000, color: "#475569" }
    ]
  },
  global: {
    mainTitle: "Global Adult Wealth: Area-Proportional Pyramids",
    popTitle: "1. Share of Global Adults (20+)",
    popCaption: "Area = % of world adult population in each tier",
    wealthTitle: "2. Share of Total Global Wealth",
    wealthCaption: "Area = % of total global net worth held",
    unitLabel: "adults worldwide",
    sources: [
      {
        label: "UBS Global Wealth Report 2026 (end-2025 adult net worth)",
        domain: "https://ubs.com",
        path: "/global/en/media/display-page-ndp/en-20260630-gwr-2026.html"
      }
    ],
    note: "Note: In the Global Wealth pyramid, the Bottom 42.1% hold 0.6% of total wealth—rendering at true scale as a sub-pixel hairline along the bottom base.",
    logFloor: 500,
    tiers: [
      { name: "Top 1.5%",     cutoff: 1000000, cumPop: 0.015, cumWealth: 0.484, color: "#ea580c" },
      { name: "Top 16.8%",    cutoff: 100000,  cumPop: 0.168, cumWealth: 0.872, color: "#eab308" },
      { name: "Top 57.9%",    cutoff: 10000,   cumPop: 0.579, cumWealth: 0.994, color: "#0d9488" },
      { name: "Bottom 42.1%", cutoff: 0,       cumPop: 1.000, cumWealth: 1.000, color: "#475569" }
    ]
  }
};
