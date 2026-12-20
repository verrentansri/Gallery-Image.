function updateclock(){
    //constanta >> nilai yang tetap/ tdk bisa diubah ubah
    const now = new Date();
    const time =now.toLocaleTimeString();
    //memanggil id 'clock' dari html
    document.getElementById('digitalclock').textContent = time;
}
setInterval(updateclock,1000);
updateclock();

function topFunction() {
    document.documentElement.scrollTop = 0; 
  }