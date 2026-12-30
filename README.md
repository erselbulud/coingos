<img src="Kaynak/App/Statik/coingos-logo.png" alt="CoinGos logo" width="68">

# CoinGos

**Personal finance and portfolio tracking · V56 · Work in progress**

I built CoinGos to see everyday spending, credit card debt and investments together. It supports Turkish and English and tracks values in Turkish lira and US dollars.

For example, when I sell part of a crypto holding, CoinGos separates the result of the sale from the gain or loss on the units I still hold. It also separates loan principal from interest and fees so I can see the cost of financing.

## What I maintain

I develop the [financial calculations](Kaynak/App/Finans), [screens](Kaynak/App/Ekranlar) and [data handling](Kaynak/App/Veri). My next priorities are testing more currency conversion cases and checking that changes still work with older records. I would use Codex to help review changes and write regression tests for these cases.

[Version notes in Turkish](Kaynak/System/Docs/YAYIN-NOTLARI.md) · [Test scenarios](Kaynak/System/Tests/finans.cjs)

## Run the local checks

With Python 3.10+ and Node.js 20+, run these commands from the repository root.

```bash
cd Kaynak
python3 -B System/Tools/paketle.py --kontrol
python3 -B System/Tools/paketle.py --test
```

The 31 local scenarios use synthetic data. They cover cases such as rounding, month-end dates, duplicate transactions and financing costs.

I am sharing this development snapshot for review. It may become private after the review. Firebase web credentials are omitted. Live sign-in and cloud sync are outside these checks. The deployment scripts target the original hosting project and should not be run for review.
