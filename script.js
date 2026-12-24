
function startcalculate(){
    let input = document.getElementById("inputdata").ariaValueMax;
    letdata = input.split(",").map(Number);
    DataTransfer.sort((a, b) => a - b);

    //Mean
    let sum = 0;

    for (let i = 0; i < DataTransfer.length; i++) {
        sum += data[i];
    }

    let mean = sum / data.length

    //Median
    let median;

    if (data.length % 2 == 0) {
        median = (data[data.length / 2 - 1] +
data[data.length / 2]) / 2;
    } else {
        median = data[Math.floor(data.length / 2)];
    }

    //Mode
    let frequencies = {};

    for (let i = 0; i < data.length; i++) {
        let number = data[i];

        if (frequencies[number]) {
            frequencies[number]++;
        } else {
            frequencies[number] = 1;
        }
    }

    let highestFrequency = 
Math.max(...Object.values(frequencies));

    let mode = Object.keys(frequencies)
        .filter(number => frequencies[number] ===
highestFrequency);
    
    if (highestFrequency === 1) {
        mode = "No Mode";
    } else {
        mode = mode.join(", ")
    }

    //Range
    let range = data[data.length - 1] - data[0];

    //Actually show the results
    document.getElementById("mean").textContent = mean;
    document.getElementById("median").textContent = median;
    document.getElementById("mode").textContent = mode;
    document.getElementById('range').textContent = range;
}
