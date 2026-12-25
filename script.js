
function startcalculate() {
    const input = document.getElementById("inputdata").value.trim();
    const results = {
        mean: document.getElementById("mean"),
        median: document.getElementById("median"),
        mode: document.getElementById("mode"),
        range: document.getElementById("range")
    };

    if (!input) {
        results.mean.textContent = "Please enter some numbers.";
        results.median.textContent = "";
        results.mode.textContent = "";
        results.range.textContent = "";
        return;
    }

    const data = input.split(",").map(value => Number(value.trim()));
    if (data.some(number => !Number.isFinite(number))) {
        results.mean.textContent = "Please enter valid numbers separated by commas.";
        results.median.textContent = "";
        results.mode.textContent = "";
        results.range.textContent = "";
        return;
    }

    data.sort((a, b) => a - b);

    const sum = data.reduce((total, number) => total + number, 0);
    const mean = sum / data.length;

    const middle = Math.floor(data.length / 2);
    const median = data.length % 2 === 0
        ? (data[middle - 1] + data[middle]) / 2
        : data[middle];

    const frequencies = new Map();
    for (const number of data) {
        frequencies.set(number, (frequencies.get(number) || 0) + 1);
    }
    const highestFrequency = Math.max(...frequencies.values());
    const modes = [...frequencies]
        .filter(([, frequency]) => frequency === highestFrequency)
        .map(([number]) => number);
    const mode = highestFrequency === 1 ? "No mode" : modes.join(", ");

    const range = data[data.length - 1] - data[0];

    results.mean.textContent = mean;
    results.median.textContent = median;
    results.mode.textContent = mode;
    results.range.textContent = range;

    //BOX PLOT
    let trace1 = {
        x: data,
        type: "box",
        name: "Your Data"
    };

    let boxData = [trace1];

    let layout = {
        title: {
            text: "Box and Whisker Plot"
        }
    };

    Plotly.newPlot("boxplot", [{
        x: data, //x for horizontal plot, y for vertical plot
        type: "box",
        name: "Data",
        boxpoints: "all"
    }], {
        title: "Box Plot",
        yaxis: { title: "Value" },
        showlegend: false
    }, {
        responsive: true
    });
}
