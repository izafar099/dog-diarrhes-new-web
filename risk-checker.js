class RiskChecker {
    constructor() {
        this.form = document.getElementById('risk-form');
        this.resultDiv = document.getElementById('result-container');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.calculateRisk(e));
        }
    }

    calculateRisk(e) {
        e.preventDefault();
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Logic Factors
        let score = 0;
        let reasons = [];
        let riskLevel = 'mild'; // mild, moderate, emergency

        // check immediate emergencies
        if (data.stool === 'bloody' || data.stool === 'black') {
            riskLevel = 'emergency';
            reasons.push("Bloody or black stool is a medical emergency.");
        }

        if (data.age === 'puppy' && (data.symptoms === 'vomiting' || data.symptoms === 'lethargy')) {
            riskLevel = 'emergency';
            reasons.push("Puppies with vomiting or lethargy can fade quickly.");
        }

        if (data.duration === 'week_plus') {
            riskLevel = 'emergency';
            reasons.push("Diarrhea lasting more than a week requires vet attention.");
        }

        // If not already emergency, check moderate
        if (riskLevel !== 'emergency') {
            if (data.symptoms === 'lethargy') {
                riskLevel = 'moderate';
                reasons.push("Lethargy indicates your dog isn't feeling well.");
            }
            if (data.duration === '2_3_days') {
                riskLevel = 'moderate';
                reasons.push("Diarrhea lasting multiple days should be monitored closely.");
            }
            if (data.age === 'senior') {
                score += 1; // Seniors are higher risk
            }
            if (data.symptoms === 'vomiting') {
                riskLevel = 'moderate';
                reasons.push("Vomiting combined with diarrhea increases dehydration risk.");
            }
        }

        // Display Result
        this.showResult(riskLevel, reasons, data);
    }

    showResult(level, reasons, data) {
        let title, color, message, cta;

        if (level === 'emergency') {
            title = "🔴 High Risk: See a Vet Immediately";
            color = 'var(--color-danger)';
            message = "Your dog's symptoms indicate a potential medical emergency. Do not wait.";
            cta = `<a href="vet-clinics.html" class="btn btn-primary" style="background-color: var(--color-danger); border:none;">Find Emergency Vet</a>`;
        } else if (level === 'moderate') {
            title = "🟡 Moderate Risk: Monitor Closely";
            color = 'var(--color-warning)';
            message = "It might be mild, but there are concerning signs. Use home remedies but go to the vet if it gets worse.";
            cta = `<a href="treatment.html" class="btn btn-primary" style="background-color: var(--color-warning); color: black; border:none;">View Home Remedies</a>`;
        } else {
            title = "🟢 Low Risk: Probable Home Care";
            color = 'var(--color-success)';
            message = "This sounds like a common upset tummy. Try a bland diet and rest.";
            cta = `<a href="treatment.html" class="btn btn-primary" style="background-color: var(--color-success); border:none;">Start Bland Diet</a>`;
        }

        // Build Reason List
        let reasonsHtml = reasons.length > 0 ? `<ul>${reasons.map(r => `<li>${r}</li>`).join('')}</ul>` : '';

        // Specific Advice
        let advice = "";
        if (data.garbage === 'yes') advice += "<p><strong>Note:</strong> Eating garbage ('Garbage Gut') is a very common cause.</p>";
        if (data.diet_change === 'yes') advice += "<p><strong>Note:</strong> Did you switch food recently? That often causes loose stool.</p>";

        this.resultDiv.innerHTML = `
            <div style="background: ${color}; color: white; padding: 2rem; border-radius: var(--radius-md); text-align: center;">
                <h2 style="color: white; margin-top:0;">${title}</h2>
                <p style="font-size: 1.2rem;">${message}</p>
            </div>
            <div style="background: white; padding: 2rem; border: 1px solid #eee; border-radius: var(--radius-md); margin-top: 1rem;">
                ${reasonsHtml}
                ${advice}
                <div style="margin-top: 2rem; text-align: center;">
                    ${cta}
                    <button id="reset-btn" class="btn btn-outline" style="margin-left: 1rem;">Check Another Dog</button>
                    <p style="margin-top: 1rem; font-size: 0.8rem; color: #888;">*Disclaimer: This tool is for information only and is not a substitute for professional veterinary advice.</p>
                </div>
            </div>
        `;

        this.resultDiv.scrollIntoView({ behavior: 'smooth' });

        document.getElementById('reset-btn').addEventListener('click', () => {
            this.form.reset();
            this.resultDiv.innerHTML = '';
            this.form.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// Initialize
// Robust Initialization
const initTool = () => {
    const form = document.getElementById('risk-form');
    if (form) {
        new RiskChecker();
        console.log('Risk Checker attached to form.');
    } else {
        console.error('Risk Tool Error: Form #risk-form not found in DOM.');
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTool);
} else {
    initTool();
}
