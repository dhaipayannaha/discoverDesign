const fluidContainer = document.getElementById('fluidContainer');
const mainContainer = document.getElementById('mainContainer');
let backBtn = document.getElementById('backBtn');
let nextBtn = document.getElementById('nextBtn');


const setOffsetLeft = () =>{
        
    const leftOffset = mainContainer.getBoundingClientRect().left

    fluidContainer.style.paddingLeft = `${leftOffset}px`;
    fluidContainer.style.paddingRight = `${leftOffset}px`;

    console.log(mainContainer.getBoundingClientRect().left);
    }

    fluidContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        fluidContainer.scrollLeft += e.deltaY;
        fluidContainer.style.scrollBehavior = 'auto';
    });

    nextBtn.addEventListener('click', () => {
        fluidContainer.style.scrollBehavior = 'smooth';
        fluidContainer.scrollLeft += 500;
    });
    
    backBtn.addEventListener('click', () => {
        fluidContainer.style.scrollBehavior = 'smooth';
        fluidContainer.scrollLeft -= 500;
    });



    window.addEventListener("resize", () => {
        setOffsetLeft()
  });
  setOffsetLeft();