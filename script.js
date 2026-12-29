
function startcalculate() {
    //Mean, median, mode, range, first/third quartile, interquartile range

    const input = document.getElementById("inputdata").value.trim();
    const results = {
        mean: document.getElementById("mean"),
        median: document.getElementById("median"),
        mode: document.getElementById("mode"),
        range: document.getElementById("range")
    };

    if (!input) {
        alert("No numbers found :(");
        return;
    }

    const data = input.split(",").map(value => Number(value.trim()));
    if (data.some(number => !Number.isFinite(number))) {
        alert("Please enter valid numbers separated by commas");
        return;
    }

    data.sort((a, b) => a - b);

    const sum = data.reduce((total, number) => total + number, 0);
    const mean = sum / data.length;

    const middle = Math.floor(data.length / 2);
    const median = data.length % 2 === 0
        ? (data[middle - 1] + data[middle]) / 2
        : data[middle];

    let lowerhalf = data.slice(0, middle);
    let upperhalf = data.slice(data.length % 2 === 0? middle : middle +1);

    function findmedian(numbers) {
        let mid = Math.floor(numbers.length / 2);

        if (numbers.length % 2 === 0) {
            return (numbers[mid-1] + numbers[mid]) / 2;
        } else {
            return numbers[mid];
        }
    }

    let q1 = data.length === 1 ? data[0] : findmedian(lowerhalf);
    let q3 = data.length === 1 ? data[0] : findmedian(upperhalf)

    let interquartiler = q3-q1;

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

    let lowerfence = q1 - (1.5 * interquartiler);
    let upperfence = q3 + (1.5 * interquartiler);

    let outlier = data.filter (number =>
        number < lowerfence || number > upperfence
    );

    results.mean.textContent = mean;
    results.median.textContent = median;
    results.mode.textContent = mode;
    results.range.textContent = range;
    document.getElementById("q1").textContent = q1;
    document.getElementById("q3").textContent = q3;
    document.getElementById("interquartiler").textContent = interquartiler
    document.getElementById("outliers").textContent =
        outlier.length === 0? "None" : outlier.join(", ")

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
        boxpoints: "all",
        quartilemethod: "exclusive"
    }], {
        title: "Box Plot",
        xaxis: { title: "Value" }, //xaxis for horizontal plot, y for vertical
        showlegend: false
    }, {
        responsive: true
    });
}

//SCATTER PLOT
function createscatter() {
    let xinput = document.getElementById("xdata").value;
    let yinput = document.getElementById("ydata").value;

    let xvalues = xinput.split(",").map(value => Number(value.trim()));
    let yvalues = yinput.split(",").map(value => Number(value.trim()));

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

    for (let i = 0; i < xvalues.length; i++) {
        let xdiff = xvalues[i] - xmean;
        let ydiff = yvalues[i] - ymean;

        numerator += xdiff * ydiff;
        xsum += xdiff **2;
        ysum += ydiff ** 2;
    }

    //Correlation Coefficient
    let correlation = xsum == 0 || ysum == 0
        ? null
        : numerator / Math.sqrt(xsum * ysum);

    document.getElementById("correlation").textContent = 
        correlation === null ? "Undefined" : correlation.toFixed(3);

    //Correlation type
    let correlationtype;

    if (correlation === null) {
        correlationtype = "Undefined";
    } else if ( correlation > 0) {
        correlationtype = "Positive";
    } else if (correlation < 0) {
        correlationtype = "Negative";
    } else {
        correlationtype = "No linear correlation";
    }

    document.getElementById("correlationtype").textContent = correlationtype;

    //Line of best fit
    let slope;
    let intercept;
    let equation = "Undefined";

    if (xsum != 0) {
        slope = numerator / xsum;
        intercept = ymean - slope * xmean;

        let sign = intercept >= 0 ? "+" : "-";
        equation = `y = ${slope.toFixed(2)}x ${sign} ${Math.abs(intercept).toFixed(2)}`;
    }

    document.getElementById("equation").textContent = equation;

    //Actually making the scatter plor
    let scattertrace = {
        x: xvalues,
        y: yvalues,
        mode: "markers",
        type: "scatter",
        name: "Data"
    };

    let scatterData = [scattertrace];

    if (xsum != 0) {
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

        scatterData.push(linetrace);
    }

    let layout = {
        title: {text: "Scatter Plot"},
        xaxis: {title: {text: "X Axis"}},
        yaxis: {title: {text: "Y Axis"}}
    };

    Plotly.newPlot("scatterplot", scatterData, layout, {
        responsive: true
    });

}

//CAPYBARA

const capybaraImages = [
    "Capybara3-Photoroom.png",
    "Capybara2-Photoroom.png"
];

const jumpscareImage = "Capybara1-Photoroom.png";

let currentcapybara = 0;
let clickcount = 0;

document.getElementById("capybara").addEventListener("click", function() {
    clickcount++;
    //Jumpscare
    if (clickcount === 5) {
        this.src = jumpscareImage;
        this.classList.add("jumpscare");
        currentcapybara = 1;
        setTimeout(() => this.classList.remove("jumpscare"), 200);
        return;
    }

    //Normal click
    currentcapybara = 1 - currentcapybara;
    this.src = capybaraImages[currentcapybara];
});
