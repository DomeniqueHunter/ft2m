function feetInchesToMeters(feet, inches) {
    const totalFeet = feet + (inches / 12);
    return totalFeet * 0.3048;
}


function metersToFeetInches(meters) {
    const totalFeet = meters / 0.3048;
    const feet = Math.floor(totalFeet);
    const inches = (totalFeet - feet) * 12;
    return { feet, inches };
}


function parseFeetInches(value) {
    const cleaned = value.trim().toLowerCase().replace('"', '');

    if (!cleaned.includes("'")) {
        const feetOnly = parseInt(cleaned, 10);

        if (Number.isNaN(feetOnly)) {
            throw new Error("Invalid feet value");
        }

        return { feet: feetOnly, inches: 0 };
    }

    const parts = cleaned.split("'");

    const feet = parseInt(parts[0], 10);
    const inches = parts[1] === "" ? 0 : parseFloat(parts[1]);

    if (Number.isNaN(feet) || Number.isNaN(inches)) {
        throw new Error("Invalid height format");
    }

    return { feet, inches };
}



document.getElementById("convert").addEventListener("click", () => {
    const ftInput = document.getElementById("ft");
    const mInput = document.getElementById("m");
    const resultEl = document.getElementById("result");
    const errorEl = document.getElementById("error");

    resultEl.textContent = "";
    errorEl.textContent = "";

    try {
        if (ftInput.value && !mInput.value) {
            const { feet, inches } = parseFeetInches(ftInput.value);
            const meters = feetInchesToMeters(feet, inches);
            resultEl.textContent = `${feet}'${inches}" = ${meters.toFixed(4)} m`;

        } else if (mInput.value && !ftInput.value) {
            const meters = parseFloat(mInput.value);
            if (Number.isNaN(meters)) {
                throw new Error("Invalid meters");
            }

            const { feet, inches } = metersToFeetInches(meters);
            resultEl.textContent =
                `${meters.toFixed(4)} m = ${feet}'${inches.toFixed(2)}"`;

        } else {
            throw new Error("Fill exactly one field");
        }

        ftInput.value = "";
        mInput.value = "";

    } catch (err) {
        errorEl.textContent = err.message;
    }
});


// Trigger convert on ENTER key
["ft", "m"].forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            e.preventDefault(); // prevent form submission / newline
            document.getElementById("convert").click();
        }
    });
});