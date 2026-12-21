# Shikkha: college website and management portal prototype

**Live prototype:** https://pallabicollage.oorol.com · portal login: https://pallabicollage.oorol.com/portal/login.html (any password works)

Static prototype of a Bangladeshi college website and its management portal, shown for a sample college, Shikkha Model College (শিক্ষা মডেল কলেজ). All names, numbers and records are sample data; photos are from Wikimedia Commons (see `images/CREDITS.md`).

- `index.html`: public website, Bangla first with an English toggle, built against the government website and accessibility guidelines.
- `portal/`: staff and student portal (dashboard, students, result sheet, fee collection, income, expense, accounts, notices). Data is generated in `portal/data.js` and kept in the browser's localStorage.

## Run locally

```sh
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765/ and http://127.0.0.1:8765/portal/login.html. The portal login accepts any password.
