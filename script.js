
function startcalculate() {
    //Mean, median, mode, range
    const input = document.getElementById("inputdata").value.trim();
    const results = {
        mean: document.getElementById("mean"),
        median: document.getElementById("median"),
        mode: document.getElementById("mode"),
        range: document.getElementById("range")
    };

    if (!input) {
        results.mean.textContent = "No numbers found :("; //Make this an alert? (pop ups)
        results.median.textContent = "";
        results.mode.textContent = "";
        results.range.textContent = "";
        return;
    }

    const data = input.split(",").map(value => Number(value.trim()));
    if (data.some(number => !Number.isFinite(number))) {
        results.mean.textContent = "Please enter valid numbers separated by commas";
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

//SCATTER PLOT
function createscatter() {
    let xinput = document.getElementById("xdata").value;
    let yinput = document.getElementById("ydata").value;

    let xvalues = xinput.split(", ").map(value => Number(value.trim()));
    let yvalues = yinput.split(", ").map(value => Number(value.trim()));

    if (
        xinput.trim() == "" ||
        yinput.trim() == "" ||
        xvalues.some(value => !Number.isFinite(value)) ||
        yvalues.some(value => !Number.isFinite(value))
    ) {
        alert("Please enter valid numbers seperated by commas");
        return;
    }

    if (xvalues.length !== yvalues.length || xvalues.length < 2) {
        alert("Please enter at least 2 pairs of coordinates with the same amount of x and y values")
        return;
    }

    let xmean = xvalues.reduce((a, b) => a + b, 0) / xvalues.length;
    let ymean = yvalues.reduce((a, b) => a + b, 0) / yvalues.length;

    let numerator = 0;
    let xsum = 0;
    let ysum = 0;

    for (let i = 0; i < svalues.length; i++) {
        let xdiff = xvlaues[i] - xmean;
        let ydiff = yvalues[i] - ymean;

        numerator += xdiff * ydiff;
        xsum += xdiff **2;
        ysum += ydiff ** 2;
    }
/*
    if (xsum == 0) {
        alert ("Your x values ")
    } */

    //Correlation Coefficient
    let correlation = ysum == 0
        ? null
        : numerator / Math.sqrt(xsum * ysum);

    document.getElementById("correlation").textContent = 
        correlation === null ? "Undefined" : correlation.toFixed(3);

    //Line of best fit
    let slope = numerator / xsum;
    let intercept = ymean - slope * xmean;

    let sign = intercept >= 0 ? "+" : "-";

    document.getElementById("equation").textContent = 
        `y = ${slope.toFixed(2)}x ${sign} ${Math.abs(intercept).toFixed(2)}`;

    //Actually making the scatter plor
    letscattertrace = {
        x: xvalues,
        y: yvalues,
        mode: "markers",
        type: "scatter",
        name: "Data"
    };

    let xmin = Math.min(...xvalues);
    let xmax = Math.max(...xvalues);

    let linetrace = {
        x: [xmin, xmax],
        y: [
            slope * xmin + intercept,
            slope * xmax + intercept
        ],
        mode: "lines",
        type: "scatter",
        name: "Line of Best Fit"
    };

    let scatterData = [scattertrace, linetrace];

    let layout = {
        title: {text: "Scatter Plot"},
        xaxis: {title: {text: "X Axis"}},
        yaxis: {title: {text: "Y Axis"}}
    };

    Plotly,newPlot("scatterplot", scatterData, layout, {
        responsive: true
    });

}
