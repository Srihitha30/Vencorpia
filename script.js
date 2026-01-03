
document.getElementById("planEventBtn").addEventListener("click", () => {
  window.location.href = "plan.html";
});


document.getElementById("vendorBtn").addEventListener("click", () => {
  window.location.href = "vendor.html";
});
const vendors = [
  { name: "Royal Caterers", service: "Catering", price: "₹800 / plate" },
  { name: "Dream Decor", service: "Decoration", price: "₹50,000+" },
  { name: "Elite Event Hall", service: "Venue", price: "₹1,20,000 / day" }
];
