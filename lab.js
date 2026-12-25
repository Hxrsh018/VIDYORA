
const VirtualLabs = {
    init() {
        this.render();
    },

    render() {
        document.getElementById("labsList").innerHTML =
            VIDYORA_DATA.labs.map(lab => `
                <article class="lab-card">
                    <p>${Planner.escape(lab.category)}</p>
                    <h3>${Planner.escape(lab.title)}</h3>
                    <p>${Planner.escape(lab.description)}</p>

                    <button class="primary-button"
                        data-lab="${lab.id}">
                        Open Experiment
                    </button>
                </article>
            `).join("");
    },

    open(id) {
        const lab = VIDYORA_DATA.labs.find(item => item.id === id);
        if (!lab) return;

        const workspace = document.getElementById("labWorkspace");

        const experiments = {
            motion: `
                <h3>Motion Simulator</h3>
                <label>Distance (metres)</label>
                <input id="labDistance" type="number" min="0" value="100">

                <label>Time (seconds)</label>
                <input id="labTime" type="number" min="0.01" value="10">

                <button class="primary-button" id="calculateLab">
                    Calculate Speed
                </button>
                <div id="labResult"></div>
            `,

            gravity: `
                <h3>Gravity Explorer</h3>
                <p>Explore the distance an object would fall in an ideal model.</p>
                <label>Time (seconds)</label>
                <input id="gravityTime" type="number" min="0" value="2">

                <button class="primary-button" id="calculateLab">
                    Calculate Distance
                </button>
                <div id="labResult"></div>
            `,

            ohms: `
                <h3>Ohm's Law Lab</h3>
                <p>Voltage = Current × Resistance</p>
                <label>Voltage (V)</label>
                <input id="ohmVoltage" type="number" min="0" value="12">

                <label>Resistance (Ω)</label>
                <input id="ohmResistance" type="number" min="0.01" value="4">

                <button class="primary-button" id="calculateLab">
                    Calculate Current
                </button>
                <div id="labResult"></div>
            `,

            pendulum: `
                <h3>Pendulum Lab</h3>
                <p>Ideal small-angle pendulum model.</p>
                <label>Length (metres)</label>
                <input id="pendulumLength" type="number" min="0.01" value="1">

                <button class="primary-button" id="calculateLab">
                    Calculate Time Period
                </button>
                <div id="labResult"></div>
            `
        };

        workspace.innerHTML = experiments[lab.type];
    },

    calculate() {
        const result = document.getElementById("labResult");

        const number = id => Number(document.getElementById(id).value);

        let answer = "";

        switch (document.querySelector("#labWorkspace h3").textContent) {
            case "Motion Simulator": {
                const d = number("labDistance");
                const t = number("labTime");

                if (!Number.isFinite(d) || !Number.isFinite(t) || d < 0 || t <= 0) {
                    answer = "Enter valid distance and time.";
                    break;
                }

                answer = `Speed = ${(d / t).toFixed(2)} m/s`;
                break;
            }

            case "Gravity Explorer": {
                const t = number("gravityTime");

                if (!Number.isFinite(t) || t < 0) {
                    answer = "Enter a valid time.";
                    break;
                }

                answer = `Ideal falling distance = ${(0.5 * 9.8 * t * t).toFixed(2)} metres`;
                break;
            }

            case "Ohm's Law Lab": {
                const v = number("ohmVoltage");
                const r = number("ohmResistance");

                if (!Number.isFinite(v) || !Number.isFinite(r) || v < 0 || r <= 0) {
                    answer = "Enter valid voltage and resistance.";
                    break;
                }

                answer = `Current = ${(v / r).toFixed(2)} A`;
                break;
            }

            case "Pendulum Lab": {
                const l = number("pendulumLength");

                if (!Number.isFinite(l) || l <= 0) {
                    answer = "Enter a valid length.";
                    break;
                }

                answer = `Time Period = ${(2 * Math.PI * Math.sqrt(l / 9.8)).toFixed(2)} seconds`;
                break;
            }
        }

        result.textContent = answer;
    }
};

document.addEventListener("click", e => {
    const labButton = e.target.closest("[data-lab]");

    if (labButton) {
        VirtualLabs.open(labButton.dataset.lab);
    }

    if (e.target.id === "calculateLab") {
        VirtualLabs.calculate();
    }
});
