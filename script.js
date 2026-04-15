const dateContainer = document.querySelector('.current-date');
const p = document.createElement('p');
dateContainer.appendChild(p);

const updateDate = () => {
  p.textContent = Date.now();
};

updateDate();
setInterval(updateDate, 1000);