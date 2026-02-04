<?php

namespace EskFest\RiskAnalyzer;

/**
 * EskFest Risk & Margin Analyzer Library
 * @link https://eskfest.org/
 */
class Analyzer {

    /**
     * Calculate the overhead margin in a 2-way market.
     * @return float Margin percentage
     */
    public static function calculateMargin($odds1, $odds2) {
        if ($odds1 <= 1 || $odds2 <= 1) return 0.0;
        
        $implied = (1 / $odds1) + (1 / $odds2);
        return round(($implied - 1) * 100, 2);
    }

    /**
     * Calculate Expected Value (EV).
     * @return float EV Percentage
     */
    public static function calculateEV($multiplier, $probability) {
        $winProb = $probability / 100;
        $loseProb = 1 - $winProb;
        
        $ev = ($winProb * ($multiplier - 1)) - ($loseProb * 1);
        return round($ev * 100, 2);
    }
}
