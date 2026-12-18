  document.addEventListener('DOMContentLoaded',function(){
                const loginbutton = document.querySelector('.login-btn');
                const cardbox = document.querySelector('.cardbox');
                const nfcsection = document.querySelector('.nfc-section');
                const timeoutsection = document.querySelector('.timeoutsection');
let countdownInterval;
let t=20;
function updateDisplay(){
                 let e=document.getElementById('countdown');
                let m=String(Math.floor(t/60|0)).padStart(2,'0');
                let s=String(t%60).padStart(2,'0');
                if(e) e.textContent = `${m}:${s}`;
                }


                function startcountdown(){
            t=20;
           
            clearInterval(countdownInterval);
            updateDisplay();
           
               
                countdownInterval = setInterval(() => {
                if(t<=0){
                   
                    clearInterval(countdownInterval);
                    nfcsection.style.display='none';
                    timeoutsection.style.display='flex';
                    setTimeout(()=>{
                        location.reload();
                    },20000);
                    return;

            
                }
                t--;
                updateDisplay();
            },1000);
                }
                if (loginbutton ) {
                    loginbutton.addEventListener('click', function(){
                    cardbox.style.width = '500px';
                    cardbox.style.height='60%';
                    timeoutsection.style.display='none';
                    nfcsection.style.display='flex';
                    loginbutton.style.minWidth=window.getComputedStyle(loginbutton).width;
                    
                    
                    loginbutton.textContent='↻';

                    
                    
                startcountdown();
                
                    });
                    }
                    });
               
                
