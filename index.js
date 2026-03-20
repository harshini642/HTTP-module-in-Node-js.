var http=require('http');
http.createServer(function(req,res){
    res.write("Hi, Apples ");
    res.end()
}).listen(2376);