/**
 * EskFest Risk Utils
 * https://eskfest.org/
 */

module.exports = {
    /**
     * Calculates the overhead margin percentage.
     * @param {number} odds1 
     * @param {number} odds2 
     * @returns {number}
     */
    calculateMargin: function(odds1, odds2) {
        if (odds1 <= 1 || odds2 <= 1) return 0;
        const implied = (1/odds1) + (1/odds2);
        return parseFloat(((implied - 1) * 100).toFixed(2));
    },

    /**
     * Calculates Expected Value percentage.
     * @param {number} multiplier 
     * @param {number} winProb (0-100)
     * @returns {number}
     */
    calculateEV: function(multiplier, winProb) {
        const pWin = winProb / 100;
        const pLose = 1 - pWin;
        const ev = (pWin * (multiplier - 1)) - (pLose * 1);
        return parseFloat((ev * 100).toFixed(2));
    }
};
