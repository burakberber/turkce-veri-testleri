# Turkish locale tests

[Türkçe](./README.tr.md)

When a Turkish CSV contains `1.234` lira, does your importer read it as 1,234 lira? Can someone typing `ığdır` find a city stored as `IĞDIR`? These ten regression tests cover Turkish currency amounts, dates, and city-name searches.

## Run the tests

From the repository root, run the suite with Node.js 22 or later. It uses only built-in modules.

```sh
node --test vakalar.test.mjs
```

## Use the cases in your project

Fork the repository and connect the three functions in `donustur.mjs` to your implementation. For other languages, read the [shared test cases](./vakalar.csv) directly. The UTF-8 file uses semicolons as delimiters, so decimal commas stay inside the amount field.

| Operation | Input | Expected output |
| --- | --- | --- |
| Amount (`tutar`) | `1.234,56` | `1234.56` |
| Date (`tarih`) | `03.04.2026` | `2026-04-03` |
| Search key (`arama`) | `IĞDIR` | `ığdır` |

The columns are `id`, `islem` (operation), `girdi` (input), `beklenen` (expected output), and `neden` (the bug the case catches). The amount function returns a string with two decimal places. The date function reads day, month, and year in that order. The search function uses Turkish lowercase rules and preserves accents. An expected value of `HATA` means the JavaScript implementation should throw a `RangeError`.

## Contribute a case

Add one row with a unique ID and a fictional input that reproduces the issue. Keep each field on one line and free of semicolons. Run the tests, then describe the user-visible bug in your pull request.
