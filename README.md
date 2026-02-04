# EskFest Risk Analyzer Library

Professional utilities for financial probability analysis and risk management.

## Homepage
[https://eskfest.org/](https://eskfest.org/)

## Features
- **Market Margin Calculation:** Determine hidden overheads.
- **Expected Value (EV) Estimation:** Analyze risk vs reward.
- **Lightweight:** Zero dependencies.

## Usage (PHP)
```php
use EskFest\RiskAnalyzer\Analyzer;

// Calculate Margin
echo Analyzer::calculateMargin(1.85, 1.85);
```

## Usage (JS)
```javascript
const esk = require('eskfest-risk-utils');

// Calculate EV
console.log(esk.calculateEV(2.10, 50));
```

## License
MIT
