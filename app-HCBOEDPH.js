// página guardada de una versión anterior: se recarga (como mucho una vez por minuto) y coge la nueva
try{if(Date.now()-(sessionStorage.recarga||0)>6e4){sessionStorage.recarga=Date.now();location.reload()}}catch(e){}
