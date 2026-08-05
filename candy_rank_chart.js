const svg = d3.select("svg");
const margin = { top: 40, right: 20, bottom: 80, left: 250 };
const width = +svg.attr("width") - margin.left - margin.right;

const chart = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

const x = d3.scaleLinear().range([0, width]);
const y = d3.scaleBand().padding(0.2);  // more padding for clarity

const xAxis = chart.append("g");
const yAxis = chart.append("g");

d3.csv("valentines_candy_data.csv").then(data => {
  const select = d3.select("#rank-select");

  function update(selectedRank) {
    const counts = d3.rollups(data, v => v.length, d => d[selectedRank])
      .filter(([candy]) => candy)
      .sort((a, b) => d3.descending(a[1], b[1]));

    // Dynamically adjust height based on number of bars
    const barHeight = 30;
    const totalHeight = counts.length * barHeight;
    const svgHeight = totalHeight + margin.top + margin.bottom;

    svg.attr("height", svgHeight);
    y.range([0, totalHeight]).domain(counts.map(d => d[0]));
    x.domain([0, d3.max(counts, d => d[1])]);

    xAxis.attr("transform", `translate(0,${totalHeight})`)
      .transition().call(d3.axisBottom(x).ticks(5));

    yAxis.transition().call(d3.axisLeft(y));

    const bars = chart.selectAll(".bar").data(counts, d => d[0]);

    // ENTER
    bars.enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", 0)
      .attr("y", d => y(d[0]))
      .attr("height", y.bandwidth())
      .attr("width", 0)
      .transition()
      .attr("width", d => x(d[1]));

    // UPDATE
    bars.transition()
      .attr("y", d => y(d[0]))
      .attr("height", y.bandwidth())
      .attr("width", d => x(d[1]));

    // EXIT
    bars.exit().transition().attr("width", 0).remove();
  }

  select.on("change", function () {
    update(this.value);
  });

  update(select.node().value);
});
