function calculateProtein() {
    const weight = document.getElementById('weight').value;
    const goal = document.getElementById('goal').value;
    const resultDiv = document.getElementById('result');

    if (weight === "" || weight <= 0) {
        resultDiv.innerHTML = "⚠️ Please enter a valid weight.";
        return;
    }

    // AI Logic Simulation
    let factor;
    if (goal === "muscle") factor = 2.2;
    else if (goal === "fatloss") factor = 1.8;
    else factor = 1.2;

    const totalProtein = (weight * factor).toFixed(1);
    
    // Simulate "Processing" feel
    resultDiv.innerHTML = "Analyzing data...";
    
    setTimeout(() => {
        resultDiv.innerHTML = `
            <strong>AI ANALYSIS COMPLETE</strong><br>
            Target: ${goal.toUpperCase()}<br>
            Recommended: ${totalProtein}g Whey/day<br>
            <em>Optimized for Protein Hub users.</em>
        `;
    }, 800);
}