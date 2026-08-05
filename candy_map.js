const width = 960;
const height = 600;

const svg = d3.select("svg")
  .attr("width", width)
  .attr("height", height);

const tooltip = d3.select("body").append("div")
  .attr("class", "tooltip")
  .style("opacity", 0);

// Color scale (custom by candy type)
const colorScale = d3.scaleOrdinal(d3.schemeTableau10);

Promise.all([
  d3.json("us-states.json"),
  d3.csv("valentines_candy_data.csv")
]).then(([us, data]) => {
  // Create a map of state => candy info
  const candyMap = new Map();
  data.forEach(d => {
    candyMap.set(d["State Name"], {
      first: d["1st Place 2024"],
      second: d["2nd Place 2024"],
      third: d["3rd Place 2024"]
    });
  });

  // Extract unique candies for color domain
  const uniqueCandies = Array.from(new Set(data.map(d => d["1st Place 2024"])));
  colorScale.domain(uniqueCandies);

  const projection = d3.geoAlbersUsa().translate([width / 2, height / 2]).scale(1000);
  const path = d3.geoPath().projection(projection);

  svg.selectAll("path")
    .data(us.features)
    .enter().append("path")
    .attr("d", path)
    .attr("fill", d => {
      const state = d.properties.name;
      const candy = candyMap.get(state)?.first;
      return candy ? colorScale(candy) : "#ccc";
    })
    .attr("stroke", "#fff")
    .attr("stroke-width", 1)
    .on("mouseover", function (event, d) {
      const state = d.properties.name;
      const candyInfo = candyMap.get(state);
      if (candyInfo) {
        tooltip.transition().duration(200).style("opacity", 0.9);
        tooltip.html(`<strong>${state}</strong><br>
          🥇 ${candyInfo.first}<br>
          🥈 ${candyInfo.second}<br>
          🥉 ${candyInfo.third}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      }
    })
    .on("mouseout", () => {
      tooltip.transition().duration(300).style("opacity", 0);
    });
});
