var canvas=document.querySelector("canvas")
var c=canvas.getContext("2d")







canvas.height=window.innerHeight
canvas.width=window.innerWidth

var x=200;
var dx=4;
function animate()
{
    requestAnimationFrame(animate)
    c.clearRect(0,0,innerWidth,innerHeight)
    c.beginPath()
    c.arc(x,200,30,0,Math.PI*2,false)
    c.stroke()
    if(x>innerWidth)
    {
        dx=-dx
    }
    x+=dx;
}
animate()